import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MessageCircle, Mail } from "lucide-react";

interface GetStartedDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  packageName?: string;
}

const GetStartedDialog = ({ open, onOpenChange, packageName }: GetStartedDialogProps) => {
  const handleWhatsApp = () => {
    const phoneNumber = "9360879428"; // Replace with actual WhatsApp number
    const baseMessage = packageName 
      ? `Hi! I'm interested in your video editing services. I'd like to know more about the ${packageName} package.`
      : "Hi! I'm interested in your video editing services.";
    const message = encodeURIComponent(baseMessage);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
    onOpenChange(false);
  };

  const handleEmail = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    onOpenChange(false);
    
    // Store package name in sessionStorage so contact form can pick it up
    if (packageName) {
      sessionStorage.setItem('selectedPackage', packageName);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">Get Started</DialogTitle>
          <DialogDescription className="text-center">
            Choose how you'd like to connect with us
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <Button
            onClick={handleWhatsApp}
            size="lg"
            className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white text-lg py-6 group"
          >
            <MessageCircle className="mr-2 group-hover:scale-110 transition-transform" />
            Continue with WhatsApp
          </Button>
          <Button
            onClick={handleEmail}
            size="lg"
            variant="outline"
            className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg py-6 group"
          >
            <Mail className="mr-2 group-hover:scale-110 transition-transform" />
            Continue with Email
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GetStartedDialog;
