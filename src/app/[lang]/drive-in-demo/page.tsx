/*
 * TEMPORARY test route for the VehicleDriveIn component (/en/drive-in-demo,
 * /nl/drive-in-demo). Delete this folder once the hero uses the component.
 */
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { VehicleDriveIn } from "@/components/vehicle-drive-in/vehicle-drive-in";
import { getDictionary } from "@/i18n/dictionaries";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function DriveInDemo() {
  const dict = await getDictionary();
  const t = dict.vehicleDriveIn;

  return (
    <main id="main" tabIndex={-1} className="flex-1 py-12">
      <h1 className="sr-only">{dict.home.placeholderTitle}</h1>
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-end">
        <VehicleDriveIn priority labels={{ ...t.transit, hint: t.hint }} />
        <VehicleDriveIn vehicle="sprinter" labels={{ ...t.sprinter, hint: t.hint }} />
      </Container>
    </main>
  );
}
