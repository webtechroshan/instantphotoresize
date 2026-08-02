package com.formfit.app

import android.content.ContentValues
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.RectF
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.MediaStore
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.FileProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import com.formfit.app.ui.App
import java.io.File

class MainActivity : ComponentActivity() {

    private var sharedUri by mutableStateOf<Uri?>(null)
    private var pendingCaptureUri: Uri? = null
    private var onCaptured: ((Uri?) -> Unit)? = null

    private val camera = registerForActivityResult(ActivityResultContracts.TakePicture()) { ok ->
        onCaptured?.invoke(if (ok) pendingCaptureUri else null)
        onCaptured = null
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        sharedUri = incomingImage(intent)
        Ads.init(this)
        setContent {
            App(
                initialUri = sharedUri,
                loadBitmap = ::loadBitmap,
                onSave = { bytes, name -> afterAction { saveToGallery(bytes, name) } },
                onShare = { bytes, name -> afterAction { share(bytes, name) } },
                onCapture = ::capturePhoto,
                onOpenUrl = ::openUrl,
                onExit = ::finish,
            )
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        sharedUri = incomingImage(intent)
    }

    /** Runs the export, then offers a full-screen ad once the file is safely on the device. */
    private fun afterAction(action: () -> Unit) {
        action()
        Ads.showAfterAction(this) {}
    }

    /** Captures straight into a cache file, so no storage permission is needed. */
    private fun capturePhoto(onResult: (Uri?) -> Unit) {
        val file = File(cacheDir, "camera/capture-${System.currentTimeMillis()}.jpg")
            .apply { parentFile?.mkdirs() }
        val uri = FileProvider.getUriForFile(this, "$packageName.fileprovider", file)
        pendingCaptureUri = uri
        onCaptured = onResult
        runCatching { camera.launch(uri) }.onFailure {
            onCaptured = null
            toast("No camera app is available on this device")
        }
    }

    private fun openUrl(url: String) {
        runCatching { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) }
            .onFailure { toast("No browser available") }
    }

    private fun incomingImage(intent: Intent?): Uri? =
        if (intent?.action == Intent.ACTION_SEND && intent.type?.startsWith("image/") == true) {
            @Suppress("DEPRECATION")
            intent.getParcelableExtra(Intent.EXTRA_STREAM)
        } else {
            null
        }

    /** Decodes at a bounded resolution so large camera photos do not exhaust memory. */
    private fun loadBitmap(uri: Uri): Bitmap? = runCatching {
        val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, bounds) }

        var sample = 1
        while (bounds.outWidth / sample > 2400 || bounds.outHeight / sample > 2400) sample *= 2

        val options = BitmapFactory.Options().apply { inSampleSize = sample }
        contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, options) }
    }.getOrNull()

    private fun saveToGallery(bytes: ByteArray, name: String) {
        val values = ContentValues().apply {
            put(MediaStore.Images.Media.DISPLAY_NAME, name)
            put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg")
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/InstantPhotoResize")
            }
        }
        val uri = contentResolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values)
        if (uri == null) {
            val fallback = File(cacheDir, "exports/$name").apply { parentFile?.mkdirs() }
            fallback.writeBytes(bytes)
            toast("Saved to ${fallback.path}")
            return
        }
        contentResolver.openOutputStream(uri)?.use { it.write(bytes) }
        toast("Saved to Pictures/InstantPhotoResize/$name")
    }

    private fun share(bytes: ByteArray, name: String) {
        val uri = ImageEngine.writeToCache(this, bytes, name)
        val intent = Intent(Intent.ACTION_SEND).apply {
            type = "image/jpeg"
            putExtra(Intent.EXTRA_STREAM, uri)
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        }
        startActivity(Intent.createChooser(intent, "Share image"))
    }

    private fun toast(message: String) = Toast.makeText(this, message, Toast.LENGTH_LONG).show()
}

/** Convenience for the composable layer, which works with plain rectangles. */
fun fullCrop(bitmap: Bitmap, aspect: Float): RectF {
    var width = bitmap.width.toFloat()
    var height = width / aspect
    if (height > bitmap.height) {
        height = bitmap.height.toFloat()
        width = height * aspect
    }
    val left = (bitmap.width - width) / 2f
    val top = (bitmap.height - height) / 2f
    return RectF(left, top, left + width, top + height)
}
