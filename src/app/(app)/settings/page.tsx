import type { Metadata } from "next";

import { Emoji } from "@/components/emoji";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { profile, goals } from "@/lib/tracker-data";

export const metadata: Metadata = {
  title: "Settings · Gramo",
  description: "Manage your goals, profile, and notifications.",
};

const notifications = [
  {
    title: "Daily logging reminder",
    desc: "A nudge at 8pm if you have not logged dinner yet.",
    on: true,
  },
  {
    title: "Streak at risk",
    desc: "Tell me when I am close to losing my streak.",
    on: true,
  },
  {
    title: "Goal reached",
    desc: "Celebrate the moment I hit my protein target.",
    on: true,
  },
  {
    title: "Weekly summary",
    desc: "A Sunday recap of my protein and macro averages.",
    on: false,
  },
];

function Card({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-6 py-5">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="px-6 py-5">{children}</div>
      {footer ? (
        <div className="flex justify-end border-t border-border px-6 py-4">
          {footer}
        </div>
      ) : null}
    </div>
  );
}

function SaveButton() {
  return (
    <button className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:brightness-95 active:scale-[0.98]">
      Save changes
    </button>
  );
}

function Field({
  id,
  label,
  defaultValue,
  suffix,
  type = "text",
}: {
  id: string;
  label: string;
  defaultValue: string;
  suffix?: string;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input id={id} type={type} defaultValue={defaultValue} className="h-10" />
        {suffix ? (
          <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted-foreground">
            {suffix}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Settings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your goals, profile, and notifications.
        </p>
      </div>

      <Tabs defaultValue="goals" className="gap-6">
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        {/* Goals */}
        <TabsContent value="goals">
          <Card
            title="Daily targets"
            description="Protein is the number Gramo helps you hit every day."
            footer={<SaveButton />}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="protein"
                label="Protein goal"
                defaultValue={String(goals.protein)}
                suffix="g"
              />
              <Field
                id="calories"
                label="Calorie goal"
                defaultValue={String(goals.calories)}
                suffix="kcal"
              />
              <Field
                id="carbs"
                label="Carb goal"
                defaultValue={String(goals.carbs)}
                suffix="g"
              />
              <Field
                id="fat"
                label="Fat goal"
                defaultValue={String(goals.fat)}
                suffix="g"
              />
            </div>
            <p className="mt-4 rounded-lg bg-muted px-3 py-2.5 text-xs text-muted-foreground">
              Tip: most people building muscle aim for 1.6 to 2.2g of protein
              per kg of bodyweight. We will help you dial this in.
            </p>
            <div className="mt-6 flex flex-col divide-y divide-border rounded-lg border border-border">
              <ToggleRow
                title="Add protein on workout days"
                desc="Bump the goal by 15g on days you log a workout."
                on
              />
              <ToggleRow
                title="Roll over unused calories"
                desc="Carry yesterday's remaining calories into today."
              />
            </div>
          </Card>
        </TabsContent>

        {/* Profile */}
        <TabsContent value="profile">
          <Card
            title="Profile"
            description="Used to personalize your targets and recommendations."
            footer={<SaveButton />}
          >
            <div className="flex items-center gap-4 pb-6">
              <span className="inline-flex size-16 items-center justify-center rounded-full bg-foreground text-lg font-semibold text-background">
                {profile.initials}
              </span>
              <div>
                <button className="inline-flex h-9 items-center rounded-lg border border-foreground px-3 text-sm font-medium text-foreground transition hover:bg-secondary active:scale-[0.98]">
                  Upload photo
                </button>
                <p className="mt-2 text-xs text-muted-foreground">
                  PNG or JPG, up to 2MB.
                </p>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Full name" defaultValue={profile.name} />
              <Field
                id="email"
                label="Email"
                type="email"
                defaultValue={profile.email}
              />
              <Field id="weight" label="Weight" defaultValue="72" suffix="kg" />
              <Field id="height" label="Height" defaultValue="171" suffix="cm" />
              <Field id="age" label="Age" defaultValue="29" suffix="yrs" />
              <Field
                id="activity"
                label="Activity level"
                defaultValue="Moderately active"
              />
            </div>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications">
          <Card
            title="Notifications"
            description="Choose what Gramo reminds you about."
            footer={<SaveButton />}
          >
            <div className="flex flex-col divide-y divide-border rounded-lg border border-border">
              {notifications.map((n) => (
                <ToggleRow
                  key={n.title}
                  title={n.title}
                  desc={n.desc}
                  on={n.on}
                />
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Billing */}
        <TabsContent value="billing">
          <div className="flex flex-col gap-6">
            <Card
              title="Plan"
              description="You are on Gramo Pro, billed annually."
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-semibold text-foreground">
                    $9
                  </span>
                  <span className="text-sm text-muted-foreground">/ month</span>
                </div>
                <div className="flex gap-2">
                  <button className="inline-flex h-9 items-center rounded-lg border border-foreground px-4 text-sm font-medium text-foreground transition hover:bg-secondary active:scale-[0.98]">
                    Change plan
                  </button>
                  <button className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:brightness-95 active:scale-[0.98]">
                    Manage billing
                  </button>
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Member since", value: "Jan 2026" },
                  { label: "Foods logged", value: "1,284" },
                  { label: "Current streak", value: "12 days" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-border bg-muted/40 p-4"
                  >
                    <p className="text-xs text-muted-foreground">{m.label}</p>
                    <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            <Card
              title="Payment method"
              description="Used for your annual subscription."
              footer={
                <button className="inline-flex h-9 items-center rounded-lg border border-foreground px-4 text-sm font-medium text-foreground transition hover:bg-secondary active:scale-[0.98]">
                  Update card
                </button>
              }
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-12 items-center justify-center rounded-md border border-border bg-muted text-xs font-semibold text-foreground">
                  VISA
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Visa ending in 4242
                  </p>
                  <p className="text-xs text-muted-foreground">Expires 08/27</p>
                </div>
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-brand/12 px-2 py-0.5 text-[11px] font-medium text-brand-strong">
                  <Emoji symbol="✅" className="text-[10px]" />
                  Active
                </span>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ToggleRow({
  title,
  desc,
  on,
}: {
  title: string;
  desc: string;
  on?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3.5">
      <div>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <Switch defaultChecked={on} />
    </div>
  );
}
