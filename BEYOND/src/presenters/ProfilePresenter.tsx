import { ProfileView } from "../views/ProfileView";
import { useAppDispatch, useAppSelector } from "../model/hooks";
import {
  selectAuthMode,
  selectPreferences,
  selectProgressView,
  selectUser,
} from "../model/selectors";
import { setPreferences } from "../model/userSlice";
import { changeAccountName, signOut } from "../model/thunks";

export function ProfilePresenter() {
  const dispatch = useAppDispatch();
  const progress = useAppSelector(selectProgressView);
  const preferences = useAppSelector(selectPreferences);
  const user = useAppSelector(selectUser);
  const authMode = useAppSelector(selectAuthMode);

  return (
    <ProfileView
      progress={progress}
      preferences={preferences}
      user={user}
      authMode={authMode}
      onUpdateName={(name) => dispatch(changeAccountName(name))}
      onSignOut={() => dispatch(signOut())}
      onChangePreferences={(changes) => dispatch(setPreferences(changes))}
    />
  );
}

export default ProfilePresenter;
