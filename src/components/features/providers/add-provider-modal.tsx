"use client";

import * as React from "react";
import {
  Building2,
  Store,
  Clock,
  Share2,
  Upload,
  ArrowLeft,
  Plus,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectNative } from "@/components/ui/select-native";
import { Textarea } from "@/components/ui/textarea";
import { PasswordInput } from "@/components/features/users/password-input";
import { cn } from "@/lib/utils";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

const POPULAR_TAGS = [
  "Adventure",
  "Luxury",
  "Family Friendly",
  "Affordable",
  "24/7 Support",
] as const;

const TIME_OPTIONS = [
  "12:00 AM",
  "06:00 AM",
  "07:00 AM",
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
  "09:00 PM",
  "10:00 PM",
  "11:00 PM",
];

function RequiredLabel({
  htmlFor,
  children,
}: {
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <Label htmlFor={htmlFor} className="flex items-center gap-1">
      {children}
      <span className="text-red-500" aria-hidden>
        *
      </span>
    </Label>
  );
}

function SectionCard({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0052FF]/10 text-[#0052FF]">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-900">{title}</h3>
          {description ? (
            <p className="mt-0.5 text-sm text-slate-500">{description}</p>
          ) : null}
        </div>
      </div>
      {children}
    </div>
  );
}

function SocialField({
  id,
  name,
  label,
  abbr,
  placeholder,
  accentClass,
}: {
  id: string;
  name: string;
  label: string;
  abbr: string;
  placeholder: string;
  accentClass: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex gap-2">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold uppercase text-white",
            accentClass
          )}
        >
          {abbr}
        </div>
        <Input id={id} name={name} className="flex-1" placeholder={placeholder} />
      </div>
    </div>
  );
}

export function AddProviderModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const formRef = React.useRef<HTMLFormElement>(null);
  const [status, setStatus] = React.useState(true);
  const [emailVer, setEmailVer] = React.useState(true);
  const [phoneVer, setPhoneVer] = React.useState(true);
  const [open24, setOpen24] = React.useState(false);
  const [desc, setDesc] = React.useState("");
  const [tags, setTags] = React.useState<string[]>([]);
  const [tagInput, setTagInput] = React.useState("");
  const [dayOpen, setDayOpen] = React.useState<Record<string, boolean>>(() =>
    DAYS.reduce((acc, d) => ({ ...acc, [d]: d !== "Sunday" }), {} as Record<string, boolean>)
  );

  const descMax = 500;

  const addTag = (t: string) => {
    const trimmed = t.trim();
    if (!trimmed || tags.includes(trimmed)) return;
    setTags((prev) => [...prev, trimmed]);
    setTagInput("");
  };

  const handleReset = () => {
    formRef.current?.reset();
    setStatus(true);
    setEmailVer(true);
    setPhoneVer(true);
    setOpen24(false);
    setDesc("");
    setTags([]);
    setTagInput("");
    setDayOpen(
      DAYS.reduce((acc, d) => ({ ...acc, [d]: d !== "Sunday" }), {} as Record<string, boolean>)
    );
  };

  React.useEffect(() => {
    if (open24) {
      setDayOpen(DAYS.reduce((acc, d) => ({ ...acc, [d]: true }), {} as Record<string, boolean>));
    } else {
      setDayOpen(
        DAYS.reduce(
          (acc, d) => ({ ...acc, [d]: d !== "Sunday" }),
          {} as Record<string, boolean>
        )
      );
    }
  }, [open24]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[min(92vh,940px)] w-full max-w-5xl overflow-hidden p-0">
        <DialogHeader className="shrink-0 space-y-1">
          <DialogTitle>Add New Provider</DialogTitle>
          <DialogDescription>
            Dashboard → Providers → Add New Provider — register a business and operating details.
          </DialogDescription>
        </DialogHeader>

        <form
          ref={formRef}
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            onOpenChange(false);
          }}
        >
          <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto px-6 pb-4">
            <div className="space-y-5">
              <SectionCard
                icon={Building2}
                title="Provider Information"
                description="Primary business and account details."
              >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="space-y-2 lg:col-span-1">
                    <RequiredLabel htmlFor="p-biz">Business / Provider Name</RequiredLabel>
                    <Input id="p-biz" name="businessName" required placeholder="Enter business name" />
                  </div>
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="p-email">Email Address</RequiredLabel>
                    <Input
                      id="p-email"
                      name="email"
                      type="email"
                      required
                      placeholder="Enter email address"
                    />
                  </div>
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="p-phone">Phone Number</RequiredLabel>
                    <div className="flex gap-2">
                      <SelectNative
                        name="phoneCode"
                        className="w-[100px] shrink-0 lg:w-[110px]"
                        defaultValue="971"
                        aria-label="Phone country code"
                      >
                        <option value="971">🇦🇪 +971</option>
                        <option value="1">🇺🇸 +1</option>
                      </SelectNative>
                      <Input
                        id="p-phone"
                        name="phone"
                        required
                        className="min-w-0 flex-1"
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="p-pass">Password</RequiredLabel>
                    <PasswordInput id="p-pass" name="password" required placeholder="Enter password" />
                  </div>
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="p-confirm">Confirm Password</RequiredLabel>
                    <PasswordInput
                      id="p-confirm"
                      name="confirmPassword"
                      required
                      placeholder="Confirm password"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="p-wa">WhatsApp Number</Label>
                    <div className="flex gap-2">
                      <SelectNative
                        name="waCode"
                        className="w-[100px] shrink-0 lg:w-[110px]"
                        defaultValue="971"
                        aria-label="WhatsApp country code"
                      >
                        <option value="971">🇦🇪 +971</option>
                        <option value="1">🇺🇸 +1</option>
                      </SelectNative>
                      <Input id="p-wa" name="whatsapp" className="min-w-0 flex-1" placeholder="WhatsApp" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="p-cat">Category</RequiredLabel>
                    <SelectNative id="p-cat" name="category" required>
                      <option value="">Select category</option>
                      <option value="car">Car Rental</option>
                      <option value="tours">Tours</option>
                      <option value="yacht">Yacht</option>
                    </SelectNative>
                  </div>
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="p-country">Country</RequiredLabel>
                    <SelectNative id="p-country" name="country" required>
                      <option value="">Select country</option>
                      <option value="ae">United Arab Emirates</option>
                      <option value="sa">Saudi Arabia</option>
                    </SelectNative>
                  </div>
                  <div className="space-y-2 lg:col-span-1">
                    <Label htmlFor="p-web">Website</Label>
                    <div className="flex rounded-lg border border-slate-200 bg-white shadow-sm focus-within:ring-2 focus-within:ring-[#0052FF]/25">
                      <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm text-slate-500">
                        https://
                      </span>
                      <Input
                        id="p-web"
                        name="website"
                        className="border-0 shadow-none focus-visible:ring-0"
                        placeholder="example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2 sm:col-span-2 lg:col-span-3">
                    <Label htmlFor="p-loc">Location / Address</Label>
                    <Input id="p-loc" name="address" placeholder="Enter full address" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="p-city">City</Label>
                    <Input id="p-city" name="city" placeholder="Enter city" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="p-biztype">Business Type</Label>
                    <SelectNative id="p-biztype" name="businessType">
                      <option value="">Select type</option>
                      <option value="llc">LLC</option>
                      <option value="sole">Sole proprietorship</option>
                    </SelectNative>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-3">
                    <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/60 px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-slate-900">Status</p>
                        <p className="text-xs text-slate-500">When active</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-600">
                          {status ? "Active" : "Inactive"}
                        </span>
                        <Switch checked={status} onCheckedChange={setStatus} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/60 px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-slate-900">Email Verification</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-600">
                          {emailVer ? "Verified" : "Unverified"}
                        </span>
                        <Switch checked={emailVer} onCheckedChange={setEmailVer} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/60 px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-slate-900">Phone Verification</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-600">
                          {phoneVer ? "Verified" : "Unverified"}
                        </span>
                        <Switch checked={phoneVer} onCheckedChange={setPhoneVer} />
                      </div>
                    </div>
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                icon={Store}
                title="Business Details"
                description="Branding, description, and discoverability."
              >
                <div className="space-y-5">
                  <div className="space-y-2">
                    <Label>Business Logo</Label>
                    <div className="flex min-h-[140px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/80 px-4 py-8 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0052FF]/10 text-[#0052FF]">
                        <Upload className="h-6 w-6" />
                      </div>
                      <Button type="button" variant="outline" className="mt-4" size="sm">
                        Upload Logo
                      </Button>
                      <p className="mt-2 text-xs text-slate-500">JPG, PNG or SVG, Max size 2MB</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="p-desc">Business Description</Label>
                    <div className="relative">
                      <Textarea
                        id="p-desc"
                        name="description"
                        value={desc}
                        onChange={(e) => setDesc(e.target.value.slice(0, descMax))}
                        placeholder="Describe your business..."
                        className="min-h-[120px] pb-8"
                        maxLength={descMax}
                      />
                      <span className="pointer-events-none absolute bottom-2 right-3 text-xs text-slate-400">
                        {desc.length}/{descMax}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="p-tags">Tags</Label>
                    <Input
                      id="p-tags"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addTag(tagInput);
                        }
                      }}
                      placeholder="Type and press enter to add tags..."
                    />
                    {tags.length > 0 ? (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {tags.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTags((prev) => prev.filter((x) => x !== t))}
                            className="rounded-full bg-[#0052FF]/10 px-3 py-1 text-xs font-medium text-[#0052FF] hover:bg-[#0052FF]/20"
                          >
                            {t} ×
                          </button>
                        ))}
                      </div>
                    ) : null}
                    <div className="pt-2">
                      <p className="mb-2 text-xs font-medium text-slate-500">Popular Tags</p>
                      <div className="flex flex-wrap gap-2">
                        {POPULAR_TAGS.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => addTag(t)}
                            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-[#0052FF]/40 hover:text-[#0052FF]"
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SectionCard>

              <SectionCard icon={Clock} title="Working Hours" description="When customers can reach you.">
                <div className="space-y-3">
                  {DAYS.map((day) => (
                    <div
                      key={day}
                      className="flex flex-col gap-3 rounded-lg border border-slate-100 bg-slate-50/40 px-3 py-3 sm:flex-row sm:items-center"
                    >
                      <div className="flex w-full items-center gap-3 sm:w-40">
                        <Checkbox
                          id={`day-${day}`}
                          checked={open24 || dayOpen[day]}
                          disabled={open24}
                          onCheckedChange={(v) =>
                            setDayOpen((prev) => ({ ...prev, [day]: v === true }))
                          }
                        />
                        <Label htmlFor={`day-${day}`} className="font-medium text-slate-900">
                          {day}
                        </Label>
                      </div>
                      <div className="flex flex-1 flex-wrap items-center gap-2">
                        <div className="grid flex-1 grid-cols-2 gap-2 sm:max-w-md">
                          <div>
                            <span className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">
                              From
                            </span>
                            <SelectNative
                              disabled={open24 || !dayOpen[day]}
                              defaultValue="09:00 AM"
                              aria-label={`${day} opens`}
                            >
                              {TIME_OPTIONS.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </SelectNative>
                          </div>
                          <div>
                            <span className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">
                              To
                            </span>
                            <SelectNative
                              disabled={open24 || !dayOpen[day]}
                              defaultValue="06:00 PM"
                              aria-label={`${day} closes`}
                            >
                              {TIME_OPTIONS.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </SelectNative>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="h-10 w-10 shrink-0"
                          disabled={open24}
                          aria-label={`Add hours for ${day}`}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  <label className="flex cursor-pointer items-center gap-2 pt-2">
                    <Checkbox checked={open24} onCheckedChange={(v) => setOpen24(v === true)} />
                    <span className="text-sm font-medium text-slate-800">Open 24 hours</span>
                  </label>
                </div>
              </SectionCard>

              <SectionCard
                icon={Share2}
                title="Social Media Links"
                description="Optional — connect social profiles."
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <SocialField
                    id="p-fb"
                    name="facebook"
                    label="Facebook"
                    abbr="f"
                    placeholder="facebook.com/yourpage"
                    accentClass="bg-[#1877F2]"
                  />
                  <SocialField
                    id="p-ig"
                    name="instagram"
                    label="Instagram"
                    abbr="IG"
                    placeholder="instagram.com/yourprofile"
                    accentClass="bg-pink-600"
                  />
                  <SocialField
                    id="p-x"
                    name="twitter"
                    label="Twitter / X"
                    abbr="X"
                    placeholder="x.com/yourhandle"
                    accentClass="bg-slate-900"
                  />
                  <SocialField
                    id="p-li"
                    name="linkedin"
                    label="LinkedIn"
                    abbr="LI"
                    placeholder="linkedin.com/company/..."
                    accentClass="bg-[#0A66C2]"
                  />
                </div>
              </SectionCard>
            </div>
          </div>

          <DialogFooter className="shrink-0">
            <Button
              type="button"
              variant="ghost"
              className="text-slate-700 sm:mr-auto"
              onClick={() => onOpenChange(false)}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Providers
            </Button>
            <div className="flex w-full gap-2 sm:w-auto">
              <Button type="button" variant="outline" onClick={handleReset}>
                Reset
              </Button>
              <Button type="submit">Create Provider</Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
