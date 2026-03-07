import Image from "next/image"

const Navbar = () => {
  return (
    <div className='flex items-center justify-between p-4'>
      {/* SEARCH BAR */}
      <div className='hidden md:flex items-center gap-2 text-xs rounded-full ring-[1.5px] ring-border bg-background px-2'>
        <Image src="/u-dashboard/search.png" alt="" width={14} height={14}/>
        <input type="text" placeholder="Search..." className="w-[200px] p-2 bg-transparent outline-none"/>
      </div>
      {/* ICONS AND USER */}
      <div className='flex items-center gap-6 justify-end w-full'>
        <div className='bg-white rounded-full w-7 h-7 flex items-center justify-center cursor-pointer'>
          <Image src="/u-dashboard/message.png" alt="" width={20} height={20}/>
        </div>
        <div className='bg-card rounded-full w-7 h-7 flex items-center justify-center cursor-pointer relative border border-border'>
          <Image src="/u-dashboard/announcement.png" alt="" width={20} height={20}/>
          <div className='absolute -top-3 -right-3 w-5 h-5 flex items-center justify-center bg-accent text-accent-foreground rounded-full text-xs'>1</div>
        </div>
        <div className='flex flex-col'>
          <span className="text-xs leading-3 font-medium text-foreground">John Doe</span>
          <span className="text-[10px] text-muted-foreground text-right">Admin</span>
        </div>
        <Image src="/u-dashboard/avatar.png" alt="" width={36} height={36} className="rounded-full"/>
      </div>
    </div>
  )
}

export default Navbar