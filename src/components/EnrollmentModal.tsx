import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface EnrollmentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Step = "medium" | "form" | "success";

export const EnrollmentModal = ({ open, onOpenChange }: EnrollmentModalProps) => {
  const [step, setStep] = useState<Step>("medium");
  const [medium, setMedium] = useState<string>("");
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
  });
  const { toast } = useToast();

  const handleMediumSelect = (selectedMedium: string) => {
    setMedium(selectedMedium);
    setStep("form");
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate inputs
    if (!formData.fullName || !formData.mobile || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    // Format WhatsApp message
    const message = `🎓 NEW ENROLLMENT REQUEST

📋 Student Details:
━━━━━━━━━━━━━━━
👤 Name: ${formData.fullName}
📱 Mobile: ${formData.mobile}
📧 Email: ${formData.email}
🌐 Medium: ${medium}

Please contact this student to complete the enrollment process.`;

    // Open WhatsApp with pre-filled message
    const whatsappNumber = '94712012707';
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Show success message
    setStep("success");
    setFormData({ fullName: "", mobile: "", email: "" });
  };

  const handleClose = () => {
    setStep("medium");
    setMedium("");
    setFormData({ fullName: "", mobile: "", email: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px] bg-background border-accent/30">
        {step === "medium" && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-display text-center text-foreground">
                Select Your Medium
              </DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4 py-6">
              <Button
                onClick={() => handleMediumSelect("Sinhala")}
                variant="outline"
                className="h-14 text-lg font-body border-accent/50 hover:bg-accent hover:text-black transition-all"
              >
                Sinhala Medium
              </Button>
              <Button
                onClick={() => handleMediumSelect("English")}
                variant="outline"
                className="h-14 text-lg font-body border-accent/50 hover:bg-accent hover:text-black transition-all"
              >
                English Medium
              </Button>
            </div>
          </>
        )}

        {step === "form" && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-display text-center text-foreground">
                Complete Your Enrollment
              </DialogTitle>
              <p className="text-sm text-muted-foreground text-center">
                Medium: {medium}
              </p>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="font-body">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  required
                  className="border-accent/30 focus:border-accent"
                  placeholder="Enter your full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mobile" className="font-body">
                  Mobile Number
                </Label>
                <Input
                  id="mobile"
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) => handleInputChange("mobile", e.target.value)}
                  required
                  className="border-accent/30 focus:border-accent"
                  placeholder="+94 XXX XXX XXX"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="font-body">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  className="border-accent/30 focus:border-accent"
                  placeholder="your@email.com"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep("medium")}
                  className="flex-1 border-accent/50"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-accent text-black hover:bg-accent/90 font-semibold"
                >
                  Submit
                </Button>
              </div>
            </form>
          </>
        )}

        {step === "success" && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-display text-center text-foreground">
                Thank You!
              </DialogTitle>
            </DialogHeader>
            <div className="py-6 text-center space-y-4">
              <p className="text-lg font-body text-muted-foreground">
                We will contact you shortly via WhatsApp to complete your enrollment.
              </p>
              <Button
                onClick={handleClose}
                className="bg-accent text-black hover:bg-accent/90 font-semibold"
              >
                Close
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
