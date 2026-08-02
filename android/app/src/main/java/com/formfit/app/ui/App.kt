package com.formfit.app.ui

import android.graphics.Bitmap
import android.net.Uri
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue

/** Single-activity navigation: the resizer plus the legal documents Play Store requires. */
@Composable
fun App(
    initialUri: Uri?,
    loadBitmap: (Uri) -> Bitmap?,
    onSave: (ByteArray, String) -> Unit,
    onShare: (ByteArray, String) -> Unit,
    onCapture: ((Uri?) -> Unit) -> Unit,
    onOpenUrl: (String) -> Unit,
    onExit: () -> Unit,
) {
    var legal by remember { mutableStateOf<LegalDoc?>(null) }

    InstantPhotoResizeTheme {
        val doc = legal
        if (doc != null) {
            LegalScreen(doc = doc, onBack = { legal = null })
        } else {
            ResizerScreen(
                initialUri = initialUri,
                loadBitmap = loadBitmap,
                onSave = onSave,
                onShare = onShare,
                onCapture = onCapture,
                onOpenLegal = { legal = it },
                onOpenUrl = onOpenUrl,
                onExit = onExit,
            )
        }
    }
}
