package com.formfit.app

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Rect
import android.graphics.RectF
import android.net.Uri
import androidx.core.content.FileProvider
import com.formfit.app.data.DocSpec
import java.io.ByteArrayOutputStream
import java.io.File

data class ExportResult(
    val bitmap: Bitmap,
    val bytes: ByteArray,
    val sizeKb: Int,
    val withinLimit: Boolean,
)

object ImageEngine {

    /**
     * Renders [source] cropped to [crop] at the spec's exact pixel size, then binary-searches
     * JPEG quality so the encoded file lands inside the spec's KB window. Files below `minKb`
     * are padded with a JPEG comment segment, which forms accept and viewers ignore.
     */
    fun export(
        source: Bitmap,
        crop: RectF,
        spec: DocSpec,
        brightness: Float,
        contrast: Float,
        cleanBackground: Boolean,
    ): ExportResult {
        val bitmap = Bitmap.createBitmap(spec.widthPx, spec.heightPx, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(bitmap)
        canvas.drawColor(Color.parseColor(spec.bgColor))

        val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        paint.colorFilter = colorFilter(brightness, contrast)

        val src = Rect(
            crop.left.toInt().coerceIn(0, source.width),
            crop.top.toInt().coerceIn(0, source.height),
            crop.right.toInt().coerceIn(0, source.width),
            crop.bottom.toInt().coerceIn(0, source.height),
        )
        canvas.drawBitmap(source, src, Rect(0, 0, spec.widthPx, spec.heightPx), paint)

        if (cleanBackground) whitenBackground(bitmap)

        var quality = 95
        var bytes = encode(bitmap, quality)
        var low = 20
        var high = 95
        if (bytes.size / 1024 > spec.maxKb) {
            repeat(8) {
                val mid = (low + high) / 2
                val candidate = encode(bitmap, mid)
                if (candidate.size / 1024 > spec.maxKb) {
                    high = mid
                } else {
                    low = mid
                    bytes = candidate
                    quality = mid
                }
            }
            if (bytes.size / 1024 > spec.maxKb) bytes = encode(bitmap, 20)
        }

        bytes = padToMinSize(bytes, spec.minKb)
        val sizeKb = bytes.size / 1024
        return ExportResult(bitmap, bytes, sizeKb, sizeKb <= spec.maxKb && sizeKb >= spec.minKb)
    }

    private fun encode(bitmap: Bitmap, quality: Int): ByteArray {
        val out = ByteArrayOutputStream()
        bitmap.compress(Bitmap.CompressFormat.JPEG, quality, out)
        return out.toByteArray()
    }

    private fun padToMinSize(bytes: ByteArray, minKb: Int): ByteArray {
        val minBytes = minKb * 1024
        if (minKb <= 0 || bytes.size >= minBytes) return bytes

        val out = ByteArrayOutputStream()
        out.write(bytes, 0, 2)
        var remaining = minBytes - bytes.size + 64
        while (remaining > 0) {
            val payload = minOf(remaining, 65531)
            out.write(0xFF)
            out.write(0xFE)
            out.write(((payload + 2) shr 8) and 0xFF)
            out.write((payload + 2) and 0xFF)
            repeat(payload) { out.write(0x20) }
            remaining -= payload + 4
        }
        out.write(bytes, 2, bytes.size - 2)
        return out.toByteArray()
    }

    private fun colorFilter(brightness: Float, contrast: Float): android.graphics.ColorFilter {
        val t = (1f - contrast) * 127.5f + (brightness - 1f) * 255f
        val matrix = floatArrayOf(
            contrast, 0f, 0f, 0f, t,
            0f, contrast, 0f, 0f, t,
            0f, 0f, contrast, 0f, t,
            0f, 0f, 0f, 1f, 0f,
        )
        return android.graphics.ColorMatrixColorFilter(matrix)
    }

    /** Lifts paper grey to pure white and darkens pen ink, for scanned signatures. */
    private fun whitenBackground(bitmap: Bitmap) {
        val pixels = IntArray(bitmap.width * bitmap.height)
        bitmap.getPixels(pixels, 0, bitmap.width, 0, 0, bitmap.width, bitmap.height)
        for (i in pixels.indices) {
            val p = pixels[i]
            val r = (p shr 16) and 0xFF
            val g = (p shr 8) and 0xFF
            val b = p and 0xFF
            val luma = 0.299 * r + 0.587 * g + 0.114 * b
            pixels[i] = when {
                luma > 165 -> Color.WHITE
                luma < 110 -> Color.rgb(maxOf(0, r - 40), maxOf(0, g - 40), maxOf(0, b - 40))
                else -> p
            }
        }
        bitmap.setPixels(pixels, 0, bitmap.width, 0, 0, bitmap.width, bitmap.height)
    }

    /** Arranges copies on a 4x6 inch 300 DPI sheet for printing at a photo shop. */
    fun printSheet(photo: Bitmap, copies: Int): Bitmap {
        val dpi = 300
        val sheet = Bitmap.createBitmap(4 * dpi, 6 * dpi, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(sheet)
        canvas.drawColor(Color.WHITE)
        val cols = if (copies <= 4) 2 else if (copies <= 8) 3 else 4
        val rows = (copies + cols - 1) / cols
        val gap = 24f
        val cellW = (sheet.width - gap * (cols + 1)) / cols
        val cellH = minOf((sheet.height - gap * (rows + 1)) / rows, cellW * photo.height / photo.width)
        val drawW = cellH * photo.width / photo.height
        val paint = Paint(Paint.FILTER_BITMAP_FLAG)
        for (i in 0 until copies) {
            val c = i % cols
            val r = i / cols
            val x = gap + c * (cellW + gap) + (cellW - drawW) / 2
            val y = gap + r * (cellH + gap)
            canvas.drawBitmap(photo, null, RectF(x, y, x + drawW, y + cellH), paint)
        }
        return sheet
    }

    fun writeToCache(context: Context, bytes: ByteArray, name: String): Uri {
        val dir = File(context.cacheDir, "exports").apply { mkdirs() }
        val file = File(dir, name)
        file.writeBytes(bytes)
        return FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", file)
    }
}
