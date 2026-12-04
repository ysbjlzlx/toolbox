import CopyTextButton from "@/components/CopyTextButton";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group";

export interface Props {
  value?: string;
  tag?: string | null;
}

const InputCopyable = ({ value, tag }: Props) => {
  return (
    <InputGroup className="my-4 h-9">
      {tag ? (
        <InputGroupAddon>
          <InputGroupText>{tag}</InputGroupText>
        </InputGroupAddon>
      ) : null}
      <InputGroupInput readOnly value={value ?? ""} />
      <InputGroupAddon align="inline-end">
        <CopyTextButton text={value} icon={false} variant="ghost" size="sm">
          复制
        </CopyTextButton>
      </InputGroupAddon>
    </InputGroup>
  );
};

export default InputCopyable;
