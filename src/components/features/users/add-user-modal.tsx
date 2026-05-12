"use client";

import * as React from "react";
import {
  User,
  Calendar,
  Shield,
  Upload,
  ArrowLeft,
  CheckCircle2,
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
import { SelectNative } from "@/components/ui/select-native";
import { Textarea } from "@/components/ui/textarea";
import { PasswordInput } from "@/components/features/users/password-input";
import { cn } from "@/lib/utils";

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

function StatusSelect({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <SelectNative id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
        <option value="suspended">Suspended</option>
      </SelectNative>
      {value === "active" ? (
        <CheckCircle2 className="pointer-events-none absolute right-9 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500" />
      ) : null}
    </div>
  );
}

function VerifiedSelect({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <SelectNative id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="verified">Verified</option>
        <option value="unverified">Unverified</option>
      </SelectNative>
      {value === "verified" ? (
        <CheckCircle2 className="pointer-events-none absolute right-9 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500" />
      ) : null}
    </div>
  );
}

export function AddUserModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const formRef = React.useRef<HTMLFormElement>(null);
  const [status, setStatus] = React.useState("active");
  const [emailVer, setEmailVer] = React.useState("verified");
  const [phoneVer, setPhoneVer] = React.useState("verified");
  const [twoFa, setTwoFa] = React.useState(false);

  const handleReset = () => {
    formRef.current?.reset();
    setStatus("active");
    setEmailVer("verified");
    setPhoneVer("verified");
    setTwoFa(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[min(92vh,920px)] w-full max-w-5xl overflow-hidden p-0">
        <DialogHeader className="shrink-0 space-y-1">
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>
            Dashboard → Users → Add New User — fill in the details below to create an account.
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
                icon={User}
                title="User Information"
                description="Add a new user to the system. Fill in the details below."
              >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="modal-fullName">Full Name</RequiredLabel>
                    <Input
                      id="modal-fullName"
                      name="fullName"
                      required
                      placeholder="Enter full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="modal-email">Email Address</RequiredLabel>
                    <Input
                      id="modal-email"
                      name="email"
                      type="email"
                      required
                      placeholder="Enter email address"
                    />
                  </div>
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="modal-phone">Phone Number</RequiredLabel>
                    <div className="flex gap-2">
                      <SelectNative
                        name="phoneCode"
                        className="w-[100px] shrink-0 lg:w-[110px]"
                        defaultValue="971"
                        aria-label="Country code"
                      >
                        <option value="971">🇦🇪 +971</option>
                        <option value="1">🇺🇸 +1</option>
                        <option value="44">🇬🇧 +44</option>
                      </SelectNative>
                      <Input
                        id="modal-phone"
                        name="phone"
                        required
                        className="min-w-0 flex-1"
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="modal-password">Password</RequiredLabel>
                    <PasswordInput
                      id="modal-password"
                      name="password"
                      required
                      placeholder="Enter password"
                    />
                  </div>
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="modal-confirm">Confirm Password</RequiredLabel>
                    <PasswordInput
                      id="modal-confirm"
                      name="confirmPassword"
                      required
                      placeholder="Confirm password"
                    />
                  </div>
                  <div className="space-y-2">
                    <RequiredLabel htmlFor="modal-role">Role</RequiredLabel>
                    <SelectNative id="modal-role" name="role" required>
                      <option value="">Select role</option>
                      <option value="user">User</option>
                      <option value="provider">Provider</option>
                      <option value="admin">Admin</option>
                    </SelectNative>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="modal-status">Status</Label>
                    <StatusSelect id="modal-status" value={status} onChange={setStatus} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="modal-emailVer">Email Verification</Label>
                    <VerifiedSelect
                      id="modal-emailVer"
                      value={emailVer}
                      onChange={setEmailVer}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="modal-phoneVer">Phone Verification</Label>
                    <VerifiedSelect
                      id="modal-phoneVer"
                      value={phoneVer}
                      onChange={setPhoneVer}
                    />
                  </div>
                </div>
              </SectionCard>

              <SectionCard icon={Calendar} title="Additional Information">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="space-y-2 sm:col-span-2 lg:col-span-3">
                    <Label>Profile Image</Label>
                    <button
                      type="button"
                      className={cn(
                        "flex min-h-[128px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/80 px-4 py-8 text-center transition hover:border-[#0052FF]/40 hover:bg-blue-50/50"
                      )}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0052FF]/10 text-[#0052FF]">
                        <Upload className="h-6 w-6" />
                      </div>
                      <p className="mt-3 text-sm font-medium text-slate-800">Upload Image</p>
                      <p className="mt-1 text-xs text-slate-500">PNG, JPG up to 2MB</p>
                    </button>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="modal-dob">Date of Birth</Label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        id="modal-dob"
                        name="dob"
                        type="date"
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="modal-gender">Gender</Label>
                    <SelectNative id="modal-gender" name="gender">
                      <option value="">Select gender</option>
                      <option value="f">Female</option>
                      <option value="m">Male</option>
                      <option value="x">Prefer not to say</option>
                    </SelectNative>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="modal-lang">Preferred Language</Label>
                    <SelectNative id="modal-lang" name="lang">
                      <option value="">Select language</option>
                      <option value="en">English</option>
                      <option value="ar">Arabic</option>
                    </SelectNative>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="modal-country">Country</Label>
                    <SelectNative id="modal-country" name="country">
                      <option value="">Select country</option>
                      <option value="ae">United Arab Emirates</option>
                      <option value="sa">Saudi Arabia</option>
                    </SelectNative>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="modal-city">City</Label>
                    <Input id="modal-city" name="city" placeholder="Enter city" />
                  </div>
                  <div className="space-y-2 sm:col-span-2 lg:col-span-3">
                    <Label htmlFor="modal-address">Address</Label>
                    <Textarea
                      id="modal-address"
                      name="address"
                      placeholder="Enter address"
                      className="min-h-[80px]"
                    />
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                icon={Shield}
                title="Permissions & Access"
                description="Control what this user can access."
              >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="space-y-2 lg:col-span-2">
                    <Label htmlFor="modal-perms">User Permissions</Label>
                    <SelectNative id="modal-perms" name="perms">
                      <option value="">Select permissions</option>
                      <option value="read">Read</option>
                      <option value="write">Write</option>
                      <option value="manage">Manage</option>
                    </SelectNative>
                  </div>
                  <div className="space-y-2 lg:col-span-2">
                    <Label htmlFor="modal-modules">Accessible Modules</Label>
                    <SelectNative id="modal-modules" name="modules">
                      <option value="">Select modules</option>
                      <option value="bookings">Bookings</option>
                      <option value="reviews">Reviews</option>
                      <option value="listings">Listings</option>
                    </SelectNative>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/60 px-4 py-3 lg:col-span-3">
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        Two-Factor Authentication
                      </p>
                      <p className="text-xs text-slate-500">
                        Enable two-factor authentication for this user
                      </p>
                    </div>
                    <Switch checked={twoFa} onCheckedChange={setTwoFa} />
                  </div>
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
              Back to Users
            </Button>
            <div className="flex w-full gap-2 sm:w-auto">
              <Button type="button" variant="outline" onClick={handleReset}>
                Reset
              </Button>
              <Button type="submit">Create User</Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
