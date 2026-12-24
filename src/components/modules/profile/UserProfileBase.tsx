"use client";

import {
  IconCalendar,
  IconCheck,
  IconId,
  IconMail,
  IconShieldCheck,
} from "@tabler/icons-react";
import UserProfileEditModal from "@/components/modals/UserProfileEditModal";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Role, UserProfile } from "@/types";
import formatDate from "@/utils/formatDate";
import Detail from "./ProfileItemDetail";

const roleNames: Record<Role, string> = {
  ADMIN: "Administrator",
  STUDENT: "Student",
  INSTRUCTOR: "Instructor",
};

export default function UserProfileBase({ profile }: { profile: UserProfile }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal details</CardTitle>
        <CardDescription>Your SkillShop account information</CardDescription>
        <CardAction>
          <UserProfileEditModal profile={profile} />
        </CardAction>
      </CardHeader>
      <Separator />
      <CardContent className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        <Detail icon={IconId} label="Name" value={profile.name} />
        <Detail icon={IconMail} label="Email" value={profile.email} />
        <Detail
          icon={IconShieldCheck}
          label="Role"
          value={roleNames[profile.role]}
        />
        <Detail
          icon={IconCheck}
          label="Email verification"
          value={profile.isVerified ? "Verified" : "Not verified"}
        />
        <Detail
          icon={IconShieldCheck}
          label="Account status"
          value={profile.isBlocked ? "Blocked" : "Active"}
        />
        <Detail
          icon={IconCalendar}
          label="Member since"
          value={formatDate(profile.createdAt)}
        />
        <Detail
          icon={IconCalendar}
          label="Last updated"
          value={formatDate(profile.updatedAt)}
        />
      </CardContent>
    </Card>
  );
}
