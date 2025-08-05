import React from 'react'

const FooterBottom = () => {
  return (
    <div className="bg-[#00252D] px-8 pb-6 text-white text-xs">
      <div className="border-t border-gray-600 pt-4 flex flex-col md:flex-row justify-between items-center gap-2">
        <p>© 2025 Syeto Labs. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </div>
  )
}

export default FooterBottom
