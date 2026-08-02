package com.formfit.app.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

/** Play Store requires the policies to be reachable inside the app, not only on the web. */
enum class LegalDoc(val title: String) {
    PRIVACY("Privacy policy"),
    TERMS("Terms of use"),
    DISCLAIMER("Disclaimer"),
    ABOUT("About"),
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun LegalScreen(doc: LegalDoc, onBack: () -> Unit) {
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(doc.title) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Back")
                    }
                },
            )
        },
    ) { padding ->
        Column(
            Modifier
                .padding(padding)
                .padding(16.dp)
                .fillMaxSize()
                .verticalScroll(rememberScrollState()),
            verticalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            Text("Last updated: $LEGAL_UPDATED", style = MaterialTheme.typography.bodySmall)
            for ((heading, body) in sections(doc)) {
                Text(heading, style = MaterialTheme.typography.titleSmall)
                Text(body, style = MaterialTheme.typography.bodyMedium)
            }
            Text(
                "Full policies: $SITE_URL",
                style = MaterialTheme.typography.bodySmall,
            )
        }
    }
}

const val LEGAL_UPDATED = "28 July 2026"
const val SITE_URL = "https://instantphotoresize.com"
const val SUPPORT_EMAIL = "support@instantphotoresize.com"
const val COMPANY = "iTree Network Solutions (itreenet.com)"

private fun sections(doc: LegalDoc): List<Pair<String, String>> = when (doc) {
    LegalDoc.PRIVACY -> listOf(
        "Your images stay on your phone" to
            "Every crop, resize and compression happens on this device using its own processor. " +
            "Instant Photo Resize has no image upload feature and no server that could receive your " +
            "photo, signature or documents. When you close the app, nothing of your image remains " +
            "except the files you chose to save.",
        "Photo access" to
            "The app uses the Android photo picker, which hands over only the single image you " +
            "select. It does not request permission to read your whole gallery. Saving an image " +
            "writes it to Pictures/InstantPhotoResize on your device.",
        "Advertising" to
            "The app shows ads from Google AdMob. To serve them, Google may use your device's " +
            "advertising ID, coarse location derived from your IP address, and app usage signals. " +
            "You can reset or delete the advertising ID and opt out of personalised ads in " +
            "Settings › Google › Ads on your phone. Google's own policy governs that data: " +
            "https://policies.google.com/technologies/ads",
        "Analytics and diagnostics" to
            "We may collect anonymous usage counts — such as which exam preset was chosen and " +
            "whether an export succeeded — and crash diagnostics. These never contain your images " +
            "or anything that identifies you personally.",
        "Children" to
            "The app is a general utility and is not directed at children under 13. We do not " +
            "knowingly collect personal information from children.",
        "Your choices" to
            "Because we hold no account and no personal data about you, there is nothing for us to " +
            "export or delete. To stop all data collection, uninstall the app. For questions, " +
            "write to $SUPPORT_EMAIL.",
    )

    LegalDoc.TERMS -> listOf(
        "Acceptance" to
            "By installing or using Instant Photo Resize you accept these terms. If you do not " +
            "agree, please uninstall the app.",
        "What the app does" to
            "It resizes and compresses images to dimensions and file sizes commonly required by " +
            "examination, identity and visa application forms. It is a formatting tool only; it " +
            "does not submit any application on your behalf.",
        "You must verify the specification" to
            "Sizes are collected from published notifications and are provided for convenience. " +
            "Requirements change without notice. You are responsible for checking the current " +
            "official notification for your own application before uploading anything.",
        "Acceptable use" to
            "Do not use the app to alter a photograph or signature in order to mislead, " +
            "impersonate another person or commit fraud. Do not process images you have no right " +
            "to use.",
        "No warranty" to
            "The app is provided as is, without warranty of any kind. We do not guarantee that any " +
            "portal will accept a file it produces.",
        "Limitation of liability" to
            "To the maximum extent permitted by law, we are not liable for any rejected " +
            "application, missed deadline, lost data or other loss arising from use of the app.",
        "Advertising" to
            "The app is free and is funded by advertising. Ads are supplied by Google AdMob and we " +
            "do not control which specific ads appear.",
        "Changes and governing law" to
            "These terms may be updated; continued use means you accept the new version. Indian " +
            "law applies and the courts of India have jurisdiction.",
    )

    LegalDoc.DISCLAIMER -> listOf(
        "Not a government service" to
            "Instant Photo Resize is an independent product of $COMPANY. It is not affiliated " +
            "with, endorsed by or connected to SSC, UPSC, IBPS, the Railway Recruitment Boards, " +
            "any state public service commission, the Passport Seva or any other authority. All " +
            "such names are used only to describe the specification a form requires.",
        "No guarantee of acceptance" to
            "We make every effort to keep the listed sizes accurate, but we cannot guarantee that " +
            "a portal will accept a given file. Always compare the output against the instructions " +
            "on your own application page.",
        "Report an incorrect size" to
            "If a specification here is out of date, tell us at $SUPPORT_EMAIL with a link to the " +
            "official notification and we will correct it.",
    )

    LegalDoc.ABOUT -> listOf(
        "Instant Photo Resize" to
            "A free tool for getting an exam photo, signature or document into the exact pixel " +
            "size and KB range an application form demands — without uploading your identity " +
            "documents to a stranger's server.",
        "Designed and developed by" to COMPANY,
        "Website" to SITE_URL,
        "Support" to SUPPORT_EMAIL,
    )
}
