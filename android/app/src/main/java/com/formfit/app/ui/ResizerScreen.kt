package com.formfit.app.ui

import android.graphics.Bitmap
import android.graphics.RectF
import android.net.Uri
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.MoreVert
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExposedDropdownMenuBox
import androidx.compose.material3.ExposedDropdownMenuDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Slider
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.formfit.app.BannerAd
import com.formfit.app.RectangleAd
import com.formfit.app.ImageEngine
import com.formfit.app.data.DocSpec
import com.formfit.app.data.EXAMS
import com.formfit.app.fullCrop
import androidx.compose.foundation.Image

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ResizerScreen(
    initialUri: Uri?,
    loadBitmap: (Uri) -> Bitmap?,
    onSave: (ByteArray, String) -> Unit,
    onShare: (ByteArray, String) -> Unit,
    onCapture: ((Uri?) -> Unit) -> Unit,
    onOpenLegal: (LegalDoc) -> Unit,
    onOpenUrl: (String) -> Unit,
    onExit: () -> Unit,
) {
    val context = LocalContext.current
    val prefs = remember(context) {
        context.getSharedPreferences("instant_photo_resize", android.content.Context.MODE_PRIVATE)
    }
    // The same person usually fills several forms for one exam, so reopen on their last choice.
    var examIndex by remember {
        mutableIntStateOf(prefs.getInt("last_exam", 0).coerceIn(0, EXAMS.lastIndex))
    }
    var specIndex by remember { mutableIntStateOf(prefs.getInt("last_spec", 0)) }
    var source by remember { mutableStateOf<Bitmap?>(null) }
    var zoom by remember { mutableFloatStateOf(1f) }
    var offsetX by remember { mutableFloatStateOf(0f) }
    var offsetY by remember { mutableFloatStateOf(0f) }
    var brightness by remember { mutableFloatStateOf(1f) }
    var contrast by remember { mutableFloatStateOf(1f) }
    var cleanBackground by remember { mutableStateOf(false) }

    val exam = EXAMS[examIndex]
    val spec: DocSpec = exam.specs[specIndex.coerceIn(0, exam.specs.lastIndex)]

    val picker = rememberLauncherForActivityResult(ActivityResultContracts.PickVisualMedia()) { uri ->
        uri?.let { source = loadBitmap(it) }
    }

    LaunchedEffect(initialUri) {
        initialUri?.let { source = loadBitmap(it) }
    }

    LaunchedEffect(source, spec) {
        zoom = 1f
        offsetX = 0f
        offsetY = 0f
        cleanBackground = spec.docType.name != "PHOTO"
    }

    val bitmap = source
    val result = remember(bitmap, spec, zoom, offsetX, offsetY, brightness, contrast, cleanBackground) {
        bitmap?.let {
            val base = fullCrop(it, spec.aspect)
            val width = base.width() / zoom
            val height = base.height() / zoom
            val cx = (base.centerX() + offsetX).coerceIn(width / 2, it.width - width / 2)
            val cy = (base.centerY() + offsetY).coerceIn(height / 2, it.height - height / 2)
            val crop = RectF(cx - width / 2, cy - height / 2, cx + width / 2, cy + height / 2)
            ImageEngine.export(it, crop, spec, brightness, contrast, cleanBackground)
        }
    }

    var confirmExit by remember { mutableStateOf(false) }
    BackHandler { confirmExit = true }

    if (confirmExit) {
        AlertDialog(
            onDismissRequest = { confirmExit = false },
            title = { Text("Close Instant Photo Resize?") },
            text = { Text("Your current image will not be saved.") },
            confirmButton = {
                TextButton(onClick = onExit) { Text("Yes, close") }
            },
            dismissButton = {
                TextButton(onClick = { confirmExit = false }) { Text("No") }
            },
        )
    }

    var menuOpen by remember { mutableStateOf(false) }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Instant Photo Resize") },
                actions = {
                    IconButton(onClick = { menuOpen = true }) {
                        Icon(Icons.Default.MoreVert, contentDescription = "More")
                    }
                    DropdownMenu(expanded = menuOpen, onDismissRequest = { menuOpen = false }) {
                        LegalDoc.entries.forEach { doc ->
                            DropdownMenuItem(
                                text = { Text(doc.title) },
                                onClick = {
                                    menuOpen = false
                                    onOpenLegal(doc)
                                },
                            )
                        }
                        DropdownMenuItem(
                            text = { Text("More tools on the website") },
                            onClick = {
                                menuOpen = false
                                onOpenUrl("$SITE_URL/tools")
                            },
                        )
                    }
                },
            )
        },
        bottomBar = { BannerAd() },
    ) { padding ->
        Column(
            Modifier
                .padding(padding)
                .padding(16.dp)
                .fillMaxSize()
                .verticalScroll(rememberScrollState()),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            Dropdown(
                label = "Exam / document",
                options = EXAMS.map { it.name },
                selected = examIndex,
                onSelect = {
                    examIndex = it
                    specIndex = 0
                    prefs.edit().putInt("last_exam", it).putInt("last_spec", 0).apply()
                },
            )
            Dropdown(
                label = "Document type",
                options = exam.specs.map { it.docType.label },
                selected = specIndex.coerceIn(0, exam.specs.lastIndex),
                onSelect = {
                    specIndex = it
                    prefs.edit().putInt("last_spec", it).apply()
                },
            )

            Card {
                Column(Modifier.padding(12.dp)) {
                    Text("Target: ${spec.label}", style = MaterialTheme.typography.titleSmall)
                    spec.notes?.let { Text(it, style = MaterialTheme.typography.bodySmall) }
                }
            }

            Row(
                Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                Button(
                    onClick = {
                        picker.launch(
                            PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly),
                        )
                    },
                    modifier = Modifier.weight(1f),
                ) {
                    Text(if (bitmap == null) "Choose photo" else "Change photo")
                }
                OutlinedButton(
                    onClick = { onCapture { uri -> uri?.let { source = loadBitmap(it) } } },
                    modifier = Modifier.weight(1f),
                ) {
                    Text("Take photo")
                }
            }

            if (bitmap != null && result != null) {
                Box(
                    Modifier
                        .fillMaxWidth()
                        .height(280.dp)
                        .background(Color(0xFF171717))
                        .pointerInput(spec) {
                            detectTransformGestures { _, pan, gestureZoom, _ ->
                                zoom = (zoom * gestureZoom).coerceIn(1f, 4f)
                                offsetX -= pan.x * 2
                                offsetY -= pan.y * 2
                            }
                        },
                    contentAlignment = Alignment.Center,
                ) {
                    Image(
                        bitmap = result.bitmap.asImageBitmap(),
                        contentDescription = "Preview of the resized image",
                        contentScale = ContentScale.Fit,
                        modifier = Modifier
                            .fillMaxSize()
                            .padding(12.dp),
                    )
                }
                Text(
                    "Pinch to zoom, drag to reposition",
                    style = MaterialTheme.typography.bodySmall,
                )

                LabelledSlider("Brightness", brightness, 0.6f..1.6f) { brightness = it }
                LabelledSlider("Contrast", contrast, 0.6f..2f) { contrast = it }

                Row(verticalAlignment = Alignment.CenterVertically) {
                    androidx.compose.material3.Checkbox(
                        checked = cleanBackground,
                        onCheckedChange = { cleanBackground = it },
                    )
                    Text("Clean background & darken ink")
                }

                Card {
                    Column(Modifier.padding(12.dp)) {
                        Text("${spec.widthPx} × ${spec.heightPx} px")
                        Text(
                            "${result.sizeKb} KB / limit ${spec.maxKb} KB " +
                                if (result.withinLimit) "✓" else "!",
                            color = if (result.withinLimit) Color(0xFF15803D) else Color(0xFFB45309),
                        )
                    }
                }

                val fileName = "${exam.slug}-${spec.docType.name.lowercase()}.jpg"
                Button(
                    onClick = { onSave(result.bytes, fileName) },
                    modifier = Modifier.fillMaxWidth(),
                ) { Text("Save to gallery") }
                OutlinedButton(
                    onClick = { onShare(result.bytes, fileName) },
                    modifier = Modifier.fillMaxWidth(),
                ) { Text("Share") }
                RectangleAd()
                Spacer(Modifier.height(24.dp))
            } else {
                Text(
                    "Your photo is processed on this device and is never uploaded.",
                    style = MaterialTheme.typography.bodySmall,
                )
                RectangleAd()
            }

            Text(
                "Designed and developed by $COMPANY",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.outline,
            )
        }
    }
    // Keeps the context reference used by the file provider alive for share exports.
    remember(context) { context }
}

@Composable
private fun LabelledSlider(
    label: String,
    value: Float,
    range: ClosedFloatingPointRange<Float>,
    onChange: (Float) -> Unit,
) {
    Column {
        Text("$label ${(value * 100).toInt()}%", style = MaterialTheme.typography.bodySmall)
        Slider(value = value, onValueChange = onChange, valueRange = range)
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun Dropdown(
    label: String,
    options: List<String>,
    selected: Int,
    onSelect: (Int) -> Unit,
) {
    var expanded by remember { mutableStateOf(false) }
    ExposedDropdownMenuBox(expanded = expanded, onExpandedChange = { expanded = !expanded }) {
        OutlinedTextField(
            value = options.getOrElse(selected) { "" },
            onValueChange = {},
            readOnly = true,
            label = { Text(label) },
            trailingIcon = { ExposedDropdownMenuDefaults.TrailingIcon(expanded = expanded) },
            modifier = Modifier
                .fillMaxWidth()
                .menuAnchor(androidx.compose.material3.MenuAnchorType.PrimaryNotEditable),
        )
        ExposedDropdownMenu(expanded = expanded, onDismissRequest = { expanded = false }) {
            options.forEachIndexed { index, option ->
                DropdownMenuItem(
                    text = { Text(option) },
                    onClick = {
                        onSelect(index)
                        expanded = false
                    },
                )
            }
        }
    }
}
