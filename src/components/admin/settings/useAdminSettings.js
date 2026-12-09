import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearSettingsStatus,
  fetchAdminSettings,
  selectSettings,
  selectSettingsError,
  selectSettingsLoading,
  selectSettingsSaved,
  selectSettingsSubmitting,
  updateSettings,
} from '../../../data/settings'

const DEFAULT_PRICING = {
  serviceFeeType: 'percentage',
  serviceFeeValue: 10,
  vatPercentage: 14,
  currency: 'EGP',
}

const DEFAULT_INSTAPAY = {
  receiverName: '',
  receiverPhone: '',
}

function mapSettingsToForm(settings) {
  return {
    pricing: {
      serviceFeeType: settings?.serviceFeeType ?? DEFAULT_PRICING.serviceFeeType,
      serviceFeeValue: settings?.serviceFeeValue ?? DEFAULT_PRICING.serviceFeeValue,
      vatPercentage: settings?.vatPercentage ?? DEFAULT_PRICING.vatPercentage,
      currency: settings?.currency ?? DEFAULT_PRICING.currency,
    },
    instapay: {
      receiverName: settings?.instapayReceiverName ?? '',
      receiverPhone: settings?.instapayReceiverPhone ?? '',
    },
  }
}

export default function useAdminSettings() {
  const dispatch = useDispatch()
  const settings = useSelector(selectSettings)
  const loading = useSelector(selectSettingsLoading)
  const submitting = useSelector(selectSettingsSubmitting)
  const saved = useSelector(selectSettingsSaved)
  const error = useSelector(selectSettingsError)

  const [pricing, setPricing] = useState(DEFAULT_PRICING)
  const [instapay, setInstapay] = useState(DEFAULT_INSTAPAY)
  const [syncedSettings, setSyncedSettings] = useState(null)

  useEffect(() => {
    dispatch(fetchAdminSettings())
    return () => {
      dispatch(clearSettingsStatus())
    }
  }, [dispatch])

  // Sync local form state when fetched settings change (without setState in effect)
  if (settings && settings !== syncedSettings) {
    setSyncedSettings(settings)
    const mapped = mapSettingsToForm(settings)
    setPricing(mapped.pricing)
    setInstapay(mapped.instapay)
  }

  const serviceFeeError =
    pricing.serviceFeeValue < 0 ? 'يجب أن تكون القيمة موجبة' : ''
  const phoneError =
    instapay.receiverPhone &&
    !/^[0-9+\-\s()]{10,20}$/.test(instapay.receiverPhone)
      ? 'يرجى إدخال رقم هاتف صحيح (10 إلى 20 رقم)'
      : ''

  const handlePricingChange = (nextPricing) => {
    if (saved || error) dispatch(clearSettingsStatus())
    setPricing(nextPricing)
  }

  const handleInstapayChange = (nextInstapay) => {
    if (saved || error) dispatch(clearSettingsStatus())
    setInstapay(nextInstapay)
  }

  const handleReset = () => {
    dispatch(clearSettingsStatus())
    const mapped = mapSettingsToForm(settings)
    setPricing(mapped.pricing)
    setInstapay(mapped.instapay)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (serviceFeeError || phoneError) return

    try {
      await dispatch(
        updateSettings({
          serviceFeeType: pricing.serviceFeeType,
          serviceFeeValue: pricing.serviceFeeValue,
          vatPercentage: pricing.vatPercentage,
          currency: pricing.currency,
          instapayReceiverName: instapay.receiverName,
          instapayReceiverPhone: instapay.receiverPhone,
        })
      ).unwrap()
    } catch {
      // Handled via settingsSlice error state
    }
  }

  return {
    loading,
    submitting,
    saved,
    error,
    pricing,
    instapay,
    serviceFeeError,
    phoneError,
    handlePricingChange,
    handleInstapayChange,
    handleReset,
    handleSubmit,
  }
}

