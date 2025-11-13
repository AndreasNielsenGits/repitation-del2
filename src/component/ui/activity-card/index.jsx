import Image from "next/image";

export default function ActivityCard({activity}) {
	return (
		<div>
			<h2>{activity.name}</h2>
			<p>{activity.weekday} {activity.time}</p>
			<Image src={activity.asset.url} width={100} height={100} alt="" />
		</div>
	)
}