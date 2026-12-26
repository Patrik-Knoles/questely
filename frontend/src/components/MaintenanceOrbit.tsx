import Image from "next/image";
import { Activity, Bug, DatabaseBackup, LifeBuoy, RefreshCw, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/** Maintenance & Support visual — port of the client-supplied
 * IntegrationsSection icon cluster: 2-3-2 rounded cards, radial fade,
 * Questely mark in the emphasized centre card. Service icons stand in for
 * the original's third-party logos (no stack revealed). */
export default function MaintenanceOrbit() {
  return (
    <div className="relative mx-auto w-fit">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 bg-radial from-transparent to-background to-75%"
      />
      <div className="mx-auto mb-2 flex w-fit justify-center gap-2">
        <IntegrationCard>
          <Activity className="text-jade" />
        </IntegrationCard>
        <IntegrationCard>
          <ShieldCheck className="text-onyx" />
        </IntegrationCard>
      </div>
      <div className="mx-auto my-2 flex w-fit justify-center gap-2">
        <IntegrationCard>
          <RefreshCw className="text-onyx" />
        </IntegrationCard>
        <IntegrationCard borderClassName="shadow-black-950/10 shadow-xl border-black/25">
          <Image src="/questely-icon.png" alt="Questely" width={64} height={64} />
        </IntegrationCard>
        <IntegrationCard>
          <LifeBuoy className="text-jade" />
        </IntegrationCard>
      </div>
      <div className="mx-auto flex w-fit justify-center gap-2">
        <IntegrationCard>
          <Bug className="text-jade" />
        </IntegrationCard>
        <IntegrationCard>
          <DatabaseBackup className="text-onyx" />
        </IntegrationCard>
      </div>
    </div>
  );
}

const IntegrationCard = ({
  children,
  className,
  borderClassName,
}: {
  children: React.ReactNode;
  className?: string;
  borderClassName?: string;
}) => {
  return (
    <div className={cn("bg-background relative flex size-20 rounded-xl", className)}>
      <div
        role="presentation"
        className={cn("absolute inset-0 rounded-xl border border-black/20", borderClassName)}
      />
      <div className="relative z-20 m-auto size-fit *:size-8">{children}</div>
    </div>
  );
};
