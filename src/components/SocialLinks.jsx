import React from 'react'
import { SiGithub, SiFacebook, SiInstagram } from 'react-icons/si'
import { BiLogoLinkedinSquare } from 'react-icons/bi'
import { Link } from 'react-router';

export const iconMap = {
    "github": SiGithub,
    "facebook": SiFacebook,
    "instagram": SiInstagram,
    "linkedin-square": BiLogoLinkedinSquare
};

export const social_links = [
    {
        id: 1,
        icon: "github",
        url: "https://github.com/Thirapat-S",
        label: "Thirapat-S"
    },
    {
        id: 2,
        icon: "facebook",
        url: "https://www.facebook.com/tonpalm.thirapat/",
        label: "Tonpalm Thirapat"
    },
    {
        id: 3,
        icon: "instagram",
        url: "https://www.instagram.com/pmm_palm/",
        label: "pmm_palm"
    },
    {
        id: 4,
        icon: "linkedin-square",
        url: "https://www.linkedin.com/in/thirapat-sisan-318560424/",
        label: "Thirapat Sisan"
    }
]

function SocialLinks() {
  return (
    <ul className="flex flex-col gap-2">
        {
            social_links.map((item) => {
                const Iconcomponents = iconMap[item.icon];
                if (!Iconcomponents) return null;

                return (
                    <li key={item.id}>
                        <Link
                            className="flex items-center py-2 px-1 gap-2 cursor-pointer group hover:bg-gray-200 rounded group active:bg-black"
                            to={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Iconcomponents className="group-active:fill-white" size={26}/>
                            <span className="group-active:text-white">{item.label}</span>
                        </Link>
                    </li>
                )
            })
        }
    </ul>
  )
}

export default SocialLinks