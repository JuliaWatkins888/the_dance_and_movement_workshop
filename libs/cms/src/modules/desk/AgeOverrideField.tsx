import { useState } from 'react';
import { Box, Checkbox, Input, Text } from '@inithium/ui';

// Mirrors AGE_OVERRIDE_OPTION in @inithium/ecommerce's age-override.ts. The API honors it only on
// staff-created orders.
const AGE_OVERRIDE_OPTION = 'ageOverrideReason';
const MAX_REASON_LENGTH = 300;

export interface AgeOverride {
  readonly enabled: boolean;
  readonly reason: string;
}

export const useAgeOverride = () => {
  const [override, setOverride] = useState<AgeOverride>({ enabled: false, reason: '' });
  const reason = override.reason.trim();
  return {
    override,
    setOverride,
    reset: () => setOverride({ enabled: false, reason: '' }),
    // An override without a reason can't be added: the reason is the only record of why.
    isIncomplete: override.enabled && reason.length === 0,
    applyTo: (options: Record<string, string>): Record<string, string> =>
      override.enabled && reason ? { ...options, [AGE_OVERRIDE_OPTION]: reason } : options,
    detailSuffix: override.enabled && reason ? ' · Age requirement waived' : '',
  };
};

export const AgeOverrideField = ({ override, onChange }: { readonly override: AgeOverride; readonly onChange: (next: AgeOverride) => void }) => (
  <Box flex={{ direction: 'col', gap: 8 }}>
    <Checkbox
      label="Override age requirement"
      checked={override.enabled}
      onCheckedChange={(checked) => onChange({ ...override, enabled: checked === true })}
    />
    {override.enabled ? (
      <>
        <Input
          label="Reason"
          placeholder="e.g. Placed by instructor after evaluation"
          value={override.reason}
          maxLength={MAX_REASON_LENGTH}
          onChange={(event) => onChange({ ...override, reason: event.target.value })}
        />
        <Text as="p" textColor={{ color: 'surface', intensity: 600 }} className="text-sm">
          Registers this dancer even if they’re outside the age range. The reason is saved on the order.
        </Text>
      </>
    ) : null}
  </Box>
);
