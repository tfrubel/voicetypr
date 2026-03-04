import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLicense } from "@/contexts/LicenseContext";
import { Check, Heart } from "lucide-react";

export function AccountSection() {
  const { isLoading } = useLicense();

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border/40">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">License</h1>
            <p className="text-sm text-muted-foreground mt-1">
              VoiceTypr is free and open source
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10">
            <Heart className="h-4 w-4 text-green-600 dark:text-green-400" />
            <span className="text-sm font-medium text-green-600 dark:text-green-400">
              Free
            </span>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* License Status Section */}
          <div className="space-y-4">
            <div className="rounded-lg border border-border/50 bg-card p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <Badge variant="default" className="font-medium">
                  {isLoading ? 'Loading...' : 'Licensed (Free)'}
                </Badge>
              </div>

              {/* Free user info */}
              <div className="space-y-4">
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded-md bg-green-500/10">
                      <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium text-green-900 dark:text-green-100">
                        All Features Unlocked
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        Enjoy all VoiceTypr features at no cost
                      </p>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground pt-2">
                  <p>
                    VoiceTypr uses local AI models for voice transcription.
                    Everything runs on your device - no cloud required.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
