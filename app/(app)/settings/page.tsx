"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Monitor, Moon, Sun, Trash2, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { useStore } from "@/store/use-store";
import { useHydrated } from "@/hooks/use-hydrated";

const goalOptions = [50, 100, 150, 250];

export default function SettingsPage() {
  const hydrated = useHydrated();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const settings = useStore((s) => s.settings);
  const updateSettings = useStore((s) => s.updateSettings);
  const resetProgress = useStore((s) => s.resetProgress);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Customize your GoQuest experience.
        </p>
      </div>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent>
          <Label className="mb-2 block">Theme</Label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "light", label: "Light", icon: Sun },
              { id: "dark", label: "Dark", icon: Moon },
              { id: "system", label: "System", icon: Monitor },
            ].map((t) => (
              <Button
                key={t.id}
                variant={mounted && theme === t.id ? "default" : "outline"}
                onClick={() => setTheme(t.id)}
                className="flex-col h-auto py-3"
              >
                <t.icon className="h-5 w-5" />
                <span className="text-xs">{t.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Learning */}
      <Card>
        <CardHeader>
          <CardTitle>Learning</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="mb-2 block">Daily XP goal</Label>
            <div className="grid grid-cols-4 gap-2">
              {goalOptions.map((g) => (
                <Button
                  key={g}
                  variant={
                    hydrated && settings.dailyGoalXp === g
                      ? "default"
                      : "outline"
                  }
                  onClick={() => updateSettings({ dailyGoalXp: g })}
                >
                  {g}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          <ToggleRow
            label="Confetti animations"
            description="Celebrate milestones with confetti."
            checked={hydrated ? settings.confettiEnabled : true}
            onCheckedChange={(v) => updateSettings({ confettiEnabled: v })}
          />
          <Separator />
          <ToggleRow
            label="Sound effects"
            description="Play sounds on correct answers and level-ups."
            checked={hydrated ? settings.soundEnabled : true}
            onCheckedChange={(v) => updateSettings({ soundEnabled: v })}
          />
          <Separator />
          <ToggleRow
            label="Reduced motion"
            description="Minimize non-essential animations."
            checked={hydrated ? settings.reducedMotion : false}
            onCheckedChange={(v) => updateSettings({ reducedMotion: v })}
          />
        </CardContent>
      </Card>

      {/* Danger zone */}
      <Card className="border-destructive/40">
        <CardHeader>
          <CardTitle className="text-destructive">Danger zone</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-medium">Reset all progress</p>
              <p className="text-sm text-muted-foreground">
                Permanently delete your XP, streaks, and achievements.
              </p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="destructive">
                  <Trash2 className="h-4 w-4" /> Reset
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    Reset all progress?
                  </DialogTitle>
                  <DialogDescription>
                    This cannot be undone. All your XP, completed lessons,
                    challenges, streaks, and achievements will be erased.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button
                      variant="destructive"
                      onClick={() => resetProgress()}
                    >
                      Yes, reset everything
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ToggleRow({
  label,
  description,
  checked,
  onCheckedChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="pr-4">
        <p className="font-medium">{label}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
