

import ProfileForm from "@/component/ui/forms/profile-form/profile-form";
import { cookies } from "next/headers";

export default async function ProfilePage() {
	const cookieStore = await cookies();
	const userId = cookieStore.get("ld_userid");
	const token = cookieStore.get("ld_token");

	const response = await fetch(`${process.env.API_BASE_URL}/users/${userId.value}`, {
		headers: {
			Authorization: "Bearer " + token.value
		}
	});
	const profileData = await response.json();

	return (
		<>
			<h1>Profil</h1>
			<ProfileForm profileData={profileData} />
		</>
	);
}