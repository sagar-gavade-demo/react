import Input from "./Input";
import { isEmail, isNotEmpty, hasMinLength, isEqualsToOtherValue } from "../util/validation";
import { useInput } from "../hooks/useInput";

export default function StateLogin() {

  const {
    emailValue,
    handleEdit: emailHandleEdit,
    handleValueChange: emailHandleValueChange,
    hasError: emailHasError
  } = useInput('', (value) => {
    return isNotEmpty(value) && !isEmail(value);
  });

  const {
    passValue,
    handleEdit: passHandleEdit,
    handleValueChange: passHandleValueChange,
    hasError: passHasError
  } = useInput(false, (value) => {
    return isNotEmpty(value) && !hasMinLength(value, 4);
  });

  function handleSubmit(event) {
    event.preventDefault();

    if (emailHasError || passHasError) {
      return;
    }
    const fd = new FormData(event.target);
    const data = Object.fromEntries(fd.entries());
    console.log(data);

  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <div className="control-row">
        <Input
          label="Email"
          id="email"
          // type="email"
          type="text"
          name="email"
          onBlur={emailHandleEdit}
          onChange={emailHandleValueChange}
          value={emailValue}
          error={emailHasError && "Please enter a valid email"}
        />

        <Input
          label="Password"
          id="password"
          // type="password"
          type="text"
          name="password"
          onBlur={passHandleEdit}
          onChange={passHandleValueChange}
          value={passValue}
          error={passHasError && "Password length should be greater or equal to 4"}
        />
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
