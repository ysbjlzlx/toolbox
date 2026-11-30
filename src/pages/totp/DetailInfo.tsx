import * as OTPAuth from "otpauth";
import { useEffect, useState } from "react";

import Iconify from "@/components/Iconify";
import { Button } from "@/components/ui/button.tsx";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field.tsx";
import { Input } from "@/components/ui/input.tsx";
import TotpCard from "./TotpCard.tsx";

const DetailInfo = () => {
  const [issuer, setIssuer] = useState<string>("");
  const [account, setAccount] = useState<string>("");
  const [secret, setSecret] = useState<string>("");
  const [instance, setInstance] = useState<OTPAuth.TOTP>();

  useEffect(() => {
    const instance = new OTPAuth.TOTP({
      issuer,
      label: account,
      secret,
    });
    setInstance(instance);
  }, [issuer, account, secret]);

  const refreshSecret = () => {
    const secret = new OTPAuth.Secret();
    setSecret(secret.base32);
  };
  return (
    <>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="">
            Issuer <span className="text-destructive">*</span>
          </FieldLabel>
          <Input id="issuer" type="text" value={issuer} onChange={(e) => setIssuer(e.target.value)} required />
        </Field>
        <Field>
          <FieldLabel htmlFor="account">Account</FieldLabel>
          <Input id="account" type="text" value={account} onChange={(e) => setAccount(e.target.value)} required />
        </Field>
        <Field>
          <FieldLabel htmlFor="secret">
            Secret <span className="text-destructive">*</span>
          </FieldLabel>
          <ButtonGroup>
            <Input id="secret" type="text" value={secret} onChange={(e) => setSecret(e.target.value)} required />
            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                refreshSecret();
              }}
            >
              <Iconify icon="lucide:refresh-ccw" />
            </Button>
          </ButtonGroup>
        </Field>
      </FieldGroup>

      <TotpCard totp={instance} />
    </>
  );
};

export default DetailInfo;
