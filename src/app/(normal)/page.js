import ActivityList from "@/component/ui/activity-list";

export default async function Home() {
  const response = await fetch(`${process.env.API_BASE_URL}/activities`);
  const activities = await response.json();
  return (
    <>
      <h1>Aktiviteter</h1>
      <ActivityList activities={activities} />
    </>
  );
}
