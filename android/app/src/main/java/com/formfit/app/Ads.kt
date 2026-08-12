package com.formfit.app

import android.app.Activity
import android.content.Context
import android.util.Log
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.viewinterop.AndroidView
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.AdSize
import com.google.android.gms.ads.AdView
import com.google.android.gms.ads.FullScreenContentCallback
import com.google.android.gms.ads.LoadAdError
import com.google.android.gms.ads.MobileAds
import com.google.android.gms.ads.interstitial.InterstitialAd
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback

/**
 * Ad unit IDs. Debug builds use Google's official test units, because requesting real ads from a
 * development device is what gets an AdMob account flagged for invalid traffic. Release builds use
 * the live units for publisher pub-9758480515947533.
 */
object AdUnits {
    private const val TEST_BANNER = "ca-app-pub-3940256099942544/6300978111"
    private const val TEST_INTERSTITIAL = "ca-app-pub-3940256099942544/1033173712"
    private const val TEST_REWARDED_INTERSTITIAL = "ca-app-pub-3940256099942544/5354046379"

    private const val LIVE_BANNER = "ca-app-pub-9758480515947533/9135746225"
    private const val LIVE_INTERSTITIAL = "ca-app-pub-9758480515947533/3595695269"
    private const val LIVE_REWARDED_INTERSTITIAL = "ca-app-pub-9758480515947533/5417023337"

    val BANNER = if (BuildConfig.DEBUG) TEST_BANNER else LIVE_BANNER
    val INTERSTITIAL = if (BuildConfig.DEBUG) TEST_INTERSTITIAL else LIVE_INTERSTITIAL
    val REWARDED_INTERSTITIAL =
        if (BuildConfig.DEBUG) TEST_REWARDED_INTERSTITIAL else LIVE_REWARDED_INTERSTITIAL
}

object Ads {
    private const val TAG = "Ads"
    private var interstitial: InterstitialAd? = null
    private var actionsSinceLastAd = 0

    fun init(context: Context) {
        MobileAds.initialize(context) { preload(context) }
    }

    private fun preload(context: Context) {
        if (interstitial != null) return
        InterstitialAd.load(
            context,
            AdUnits.INTERSTITIAL,
            AdRequest.Builder().build(),
            object : InterstitialAdLoadCallback() {
                override fun onAdLoaded(ad: InterstitialAd) {
                    interstitial = ad
                }

                override fun onAdFailedToLoad(error: LoadAdError) {
                    Log.w(TAG, "Interstitial failed to load: ${error.message}")
                    interstitial = null
                }
            },
        )
    }

    /**
     * Shows a full-screen ad after a save or share, but only on every second action so the tool
     * stays usable. Always invokes [onDone], whether or not an ad was available.
     */
    fun showAfterAction(activity: Activity, onDone: () -> Unit) {
        actionsSinceLastAd++
        val ad = interstitial
        if (ad == null || actionsSinceLastAd < 2) {
            preload(activity)
            onDone()
            return
        }
        actionsSinceLastAd = 0
        interstitial = null
        ad.fullScreenContentCallback = object : FullScreenContentCallback() {
            override fun onAdDismissedFullScreenContent() {
                preload(activity)
                onDone()
            }

            override fun onAdFailedToShowFullScreenContent(error: com.google.android.gms.ads.AdError) {
                preload(activity)
                onDone()
            }
        }
        ad.show(activity)
    }
}

/** 300x250 in-content rectangle, shown between the tool and the page content. */
@Composable
fun RectangleAd(modifier: Modifier = Modifier) {
    val context = LocalContext.current
    AndroidView(
        modifier = modifier.fillMaxWidth(),
        factory = {
            AdView(context).apply {
                setAdSize(AdSize.MEDIUM_RECTANGLE)
                adUnitId = AdUnits.BANNER
                loadAd(AdRequest.Builder().build())
            }
        },
    )
}

/** Bottom-anchored adaptive banner, sized to the device width. */
@Composable
fun BannerAd(modifier: Modifier = Modifier) {
    val context = LocalContext.current
    val widthDp = LocalConfiguration.current.screenWidthDp
    AndroidView(
        modifier = modifier.fillMaxWidth(),
        factory = {
            AdView(context).apply {
                setAdSize(AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(context, widthDp))
                adUnitId = AdUnits.BANNER
                loadAd(AdRequest.Builder().build())
            }
        },
    )
}
