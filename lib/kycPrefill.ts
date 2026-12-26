export const KYC_VOLUME_PREFILL_EVENT = "mpe-kyc-volume-prefill";

export function prefillKycMonthlyVolume(value: string) {
  window.dispatchEvent(new CustomEvent(KYC_VOLUME_PREFILL_EVENT, { detail: value }));
}
