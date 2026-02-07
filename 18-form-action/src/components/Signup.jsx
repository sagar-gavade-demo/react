import { isEmail, isNotEmpty, isEqualToOtherValue, hasMinLength } from "../util/validation";
import { useActionState } from "react";


  function signUpAction(prevFormData, formData) {
   
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirm-password');
    const fname = formData.get('first-name');
    const lname = formData.get('last-name');
    const role = formData.get('role');
    const acquisition = formData.getAll('acquisition');
    const terms = formData.get('terms');
    let error = [];

    if (!isEmail(email)) {
      error.push('Email is invalid');
    }

    if (!isNotEmpty(password)) {
      error.push('Password field is empty');
    }

    if (!hasMinLength(password)) {
      error.push('Password length is short');
    }

    if (!isEqualToOtherValue(password, confirmPassword)) {
      error.push('Passwords do not match');
    }

    if (!isNotEmpty(fname)) {
      error.push('First Name field is empty');
    }

    if (!isNotEmpty(lname)) {
      error.push('Last Name field is empty');
    }

    if (!role) {
      error.push('Please select a role');
    }

    if (!acquisition) {
      error.push('Please select a acquisition')
    }

    if (error.length > 0) {
      return {
        error: error, enteredValues: {
          email,
          password,
          confirmPassword,
          fname,
          lname,
          role,
          acquisition
        }
      };
    }

    return {
      error: null, enteredValues: {
        email,
        password,
        confirmPassword,
        fname,
        lname,
        role,
        acquisition
      }
    };
  }

export default function Signup() {

  const [formState, formAction] = useActionState(signUpAction, { error: null });

  return (
    <form action={formAction}>
      <h2>Welcome on board!</h2>
      <p>We just need a little bit of data from you to get you started 🚀</p>

      <div className="control">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          defaultValue={formState.enteredValues?.email}
        />
      </div>

      <div className="control-row">
        <div className="control">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            autoComplete="new-password"
            defaultValue={formState.enteredValues?.password} />
        </div>

        <div className="control">
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            id="confirm-password"
            type="password"
            name="confirm-password"
            autoComplete="new-password"
            defaultValue={formState.enteredValues?.confirmPassword}
          />
        </div>
      </div>

      <hr />

      <div className="control-row">
        <div className="control">
          <label htmlFor="first-name">First Name</label>
          <input type="text" id="first-name" name="first-name" defaultValue={formState.enteredValues?.fname} />
        </div>

        <div className="control">
          <label htmlFor="last-name">Last Name</label>
          <input type="text" id="last-name" name="last-name" defaultValue={formState.enteredValues?.lname} />
        </div>
      </div>

      <div className="control">
        <label htmlFor="phone">What best describes your role?</label>
        <select id="role" name="role" defaultValue={formState.enteredValues?.role}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="employee">Employee</option>
          <option value="founder">Founder</option>
          <option value="other">Other</option>
        </select>
      </div>

      <fieldset>
        <legend>How did you find us?</legend>
        <div className="control">
          <input
            type="checkbox"
            id="google"
            name="acquisition"
            value="google"
            defaultChecked={formState.enteredValues?.acquisition.includes('google')}
          />
          <label htmlFor="google">Google</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="friend"
            name="acquisition"
            value="friend"
            defaultChecked={formState.enteredValues?.acquisition.includes('friend')}
          />
          <label htmlFor="friend">Referred by friend</label>
        </div>

        <div className="control">
          <input type="checkbox"
            id="other"
            name="acquisition"
            value="other"
            defaultChecked={formState.enteredValues?.acquisition.includes('other')} />
          <label htmlFor="other">Other</label>
        </div>
      </fieldset>

      <div className="control">
        <label htmlFor="terms-and-conditions">
          <input type="checkbox" id="terms-and-conditions" name="terms" 
          defaultChecked={formState.enteredValues?.terms}
          />I
          agree to the terms and conditions
        </label>
      </div>

      {formState.error && <ul className="error">
        {formState.error.map((err) =>
          (<li key={err}>{err}</li>)
        )}
      </ul>}

      <p className="form-actions">
        <button type="reset" className="button button-flat">
          Reset
        </button>
        <button className="button">Sign up</button>
      </p>
    </form>
  );
}
