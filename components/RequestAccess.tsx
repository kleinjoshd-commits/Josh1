import KycForm from "@/components/KycForm";

type Props = {
  title?: string;
  lede?: string;
  submitLabel?: string;
};

export default function RequestAccess({
  title = "Talk to us.",
  lede = "Tell us what you pay out, issue, or check.",
  submitLabel = "Talk to us",
}: Props) {
  return <KycForm title={title} lede={lede} submitLabel={submitLabel} />;
}
