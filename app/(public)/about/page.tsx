import Banner from "@/components/(public)/shared/Banner";
import { companyName } from "@/lib/data";

export default function AboutPage() {
    return (
        <main>
            <Banner
                imgLink="/logo/Gemini_Generated_Image_ru7fueru7fueru7f.png"
                pageTitle="About Us"
                subtitle="Push past your limits with world-class training programs designed for every fitness level."
                badgeLabel={companyName}
            />
        </main>
    )
}