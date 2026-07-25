import React from 'react'
import 'boxicons'
import { Link } from 'react-router'

function PrivacyPolicy() {
  return (
    <div id="privacy-policy" className='w-full'>
        {/* top */}
        <div className="flex md:items-baseline md:flex-row flex-col border-t-2 border-b-2 border-gray-100 py-2">
            <Link to="/" className="flex items-center cursor-pointer">
                <box-icon type='solid' name='chevron-left'className="fill-blue-800"></box-icon>
                <span className="md:text-xl text-[16px] text-blue-800">Back</span>
            </Link>
            <h1 className="font-bold md:text-2xl text-[20px] ml-6">Privacy Policy</h1>
            <span className='mx-5 text-gray-500 md:text-[20px] text-[13px]'>Last updated: 24/7/2569</span>
        </div>
        {/* end top */}
        <div className="w-full my-5">
            <h1 className='font-bold text-xl'>Data collection</h1>
            <p>This website "Tonpalm personal website" does not collect,store, or process any personal data from visitors.</p><br />

            <h1 className='font-bold text-xl'>Third-Party Links</h1>
            <p>
                This website may contain link to external website(such as Buy Me a Coffee,GitHub, or social media). 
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