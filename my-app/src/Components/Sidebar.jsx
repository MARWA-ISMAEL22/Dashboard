const links = ["dashboard","products","orders"]
function SideBar({page,setPage}) {
  return (
   <aside className="sidebar">
    <h2 className="brand">💰Shop Admin</h2>
    {
      links.map((link)=>(
          <button className={link===page?"nav-btn active":"nav-btn "} onClick={()=>setPage(link)}>
            {link}
          </button>
      ))
    }
   </aside>
  )
}

export default SideBar