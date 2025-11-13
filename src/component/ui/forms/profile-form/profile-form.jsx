
"use client";

import { useActionState } from "react";
import profileAction from "./profile-action";


export default function ProfileForm({ profileData }) {
	const [formState, formAction, pending] = useActionState(profileAction);

	return (
		<form action={formAction}>
			<div>
				<label>
					<span>Brugernavn</span>
					<input type="text" name="username" value={profileData.username} readOnly disabled />
				</label>
				<span></span>
			</div>
			<div>
				<label>
					<span>Fornavn</span>
					<input type="text" name="firstname" defaultValue={profileData.firstname} />
				</label>
				<span></span>
			</div>
			<div>
				<label>
					<span>Efternavn</span>
					<input type="text" name="lastname" defaultValue={profileData.lastname} />
				</label>
				<span></span>
			</div>
			<div>
				<label>
					<span>Alder</span>
					<input type="number" name="age" defaultValue={profileData.age} />
				</label>
				<span></span>
			</div>
			<div>
				<label>
					<span>Profilbillede</span>
					<input type="file" name="profileimage" accept="image/*" />
				</label>
				<span></span>
			</div>
			<button type="submit">Gem</button>
		</form>
	)
}