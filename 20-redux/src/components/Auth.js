import classes from './Auth.module.css';
import { useDispatch } from 'react-redux';
import { authActions } from '../store';

const Auth = () => {

  const dispatch = useDispatch();

  function handleFormAction(event){
    event.preventDefault();
    
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;

    if(email && password){
      dispatch(authActions.authenticate());
    }
  }

  return (
    <main className={classes.auth}>
      <section>
        <form onSubmit={handleFormAction}>
          <div className={classes.control}>
            <label htmlFor='email'>Email</label>
            <input type='email' id='email' required/>
          </div>
          <div className={classes.control}>
            <label htmlFor='password'>Password</label>
            <input type='password' id='password' required/>
          </div>
          <button>Login</button>
        </form>
      </section>
    </main>
  );
};

export default Auth;
