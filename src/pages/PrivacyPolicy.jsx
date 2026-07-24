import React from 'react'
import 'boxicons'
import { Link } from 'react-router'

function PrivacyPolicy() {
  return (
    <div id="privacy-policy">
        {/* top */}
        <div className="flex items-baseline">
            <Link to="/" className="flex items-center cursor-pointer">
                <box-icon type='solid' name='chevron-left'className="fill-blue-800"></box-icon>
                <span className="text-xl text-blue-800">Back</span>
            </Link>
            <h1 className="font-bold text-2xl ml-6">Privacy Policy</h1>
            <span className='mx-5 text-gray-500'>Last updated: 24/7/2569</span>
        </div>
        {/* end top */}
        <div className="mx-30 my-5">
            <h1 className='font-bold text-xl'>Data collection</h1>
            <p>This website "Tonpalm personal website" does not collect,store, or process any personal data from visitors.</p><br />

            <h1 className='font-bold text-xl'>Third-Party Links</h1>
            <p>
                This website may contain link to external website(such as <b>Buy Me a Coffee</b>,GitHub, or social media). 
                These third-party site have their own privacy policies, and we are not responsible for thier content or data practices, 
                We recommend reviewing their privacy policies separately
            </p><br />

            <h1 className='font-bold text-xl'>Change to This policy</h1>
            <p>
                If this policy changes in the future(for example, if analytics or contact forms are added), 
                this page will be updated accordingly
            </p><br />
            
            <h1 className='font-bold text-xl'>Contact</h1>
            <p>
                If you have any questions about this privacy policy, you can contact me at: tonpalm.workspace@gmail.com
            </p>
        </div>
    </div>
  )
}

export default PrivacyPolicy