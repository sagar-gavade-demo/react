import { useActionState, useContext } from "react";
import { OpinionsContext } from "../store/opinions-context";
import Submit from "./Submit";

export function NewOpinion() {

  const [state, formAction] = useActionState(opinionSubmit, { errors: null });

  const {addOpinion} = useContext(OpinionsContext);

  async function opinionSubmit(prevState, formData) {

    const userName = formData.get('userName');
    const title = formData.get('title');
    const body = formData.get('body');
  
    let errors = [];
  
    if (!userName.trim()) {
      errors.push('Please provide a username');
    }
  
    if (title.trim().length < 5) {
      errors.push('Title must be at least 5 character long.');
    }
  
    if (body.trim().length < 10 || body.trim().length > 300) {
      errors.push('Opinion must be between 10 and 300 character');
    }
  
    if (errors.length > 0) {
      return { errors: errors, enteredValues: { userName, title, body } };
    }

    await addOpinion({ userName, title, body });
  
    return { errors: null, enteredValues: { userName, title, body } };
  }

  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>
      <form action={formAction}>
        {state.errors && <div className="errors">
          <ul>{state.errors.map((err) => (
            <li key={err}>{err}</li>
          ))}</ul>
        </div>}
        <div className="control-row">
          <p className="control">
            <label htmlFor="userName">Your Name</label>
            <input type="text" id="userName" name="userName" defaultValue={state.enteredValues?.userName} />
          </p>
          <p className="control">
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title" defaultValue={state.enteredValues?.title} />
          </p>
        </div>
        <p className="control">
          <label htmlFor="body">Your Opinion</label>
          <textarea id="body" name="body" rows={5} defaultValue={state.enteredValues?.body}></textarea>
        </p>

        <Submit/>
      </form>
    </div>
  );
}
