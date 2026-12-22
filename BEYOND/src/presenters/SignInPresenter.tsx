import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { SignInView } from "../views/SignInView";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import {
  selectAuthBusy,
  selectAuthError,
  selectAuthMode,
  selectUser,
} from "../model/selectors";
import { validatePassword } from "../model/validation";
import { clearAuthError } from "../model/userSlice";
import { signIn, signInWithGoogle, signUp } from "../model/thunks";

export function SignInPresenter() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const busy = useAppSelector(selectAuthBusy);
  const error = useAppSelector(selectAuthError);
  const mode = useAppSelector(selectAuthMode);
  const user = useAppSelector(selectUser);

  // Once a real account is signed in, go to the profile.
  useEffect(() => {
    if (user && !user.isLocal) navigate("/profile", { replace: true });
  }, [user, navigate]);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  return (
    <SignInView
      busy={busy}
      error={error}
      localMode={mode === "local"}
      onSignIn={(email, password) => dispatch(signIn(email, password))}
      onSignUp={(email, password, name) =>
        dispatch(signUp(email, password, name))
      }
      onGoogle={() => dispatch(signInWithGoogle())}
      validatePassword={validatePassword}
      onClearError={() => dispatch(clearAuthError())}
    />
  );
}

export default SignInPresenter;
