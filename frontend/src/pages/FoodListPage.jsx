import { useEffect, useState } from 'react';
import { listFoods } from '../api/client.js';
import { useNavigate } from 'react-router-dom';
import './FoodListPage.css' ;
import { Link } from 'react-router-dom';
/**
 * หน้า 1 — รายการอาหาร
 *
 * TODO ที่ต้องทำให้ครบตามดีไซน์
 *  - header และแถบหัวเรื่องพร้อมปุ่ม "เพิ่มอาหาร"
 *  - การ์ดค้นหา ใส่ debounce 300ms ก่อนยิง API
 *  - ตาราง 4 คอลัมน์ ชื่ออาหาร / วัตถุดิบ / ราคารวมต้นทุน / จัดการ
 *  - empty state เมื่อค้นไม่พบ
 *  - แถบท้ายตาราง จำนวนรายการ และปุ่มแบ่งหน้า
 */
export default function FoodListPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search , setSearch] = useState("")
  const navigate = useNavigate();
  const [debounce , setDebounce] = useState("") ; 


  useEffect(() => {
    const time = setTimeout(() => setDebounce(search.trim()), 300)
    return () => clearTimeout(time)
  }, [search]);

  useEffect(() => {
    let cancel = false ; 
    setLoading(true) ; 

    listFoods({ q: debounce , page: 1, pageSize: 10 })
      .then((res) => {
        if (!cancel)
          setRows(res.data);
      })
      .finally(() => {
        if (!cancel)
          setLoading(false)});
    return () => {cancel = true}
  }, [debounce]);


  
  
  const handleSearchBar = (e) => {
    setSearch(e.target.value)
    };


  
  
  return (
    <main className='mainfood-contanier' style={{ padding: 32 }}>
      <h1>รายการอาหาร</h1>
      <button className='btn-add' type='button' onClick={() => navigate('/foods/new')}>+ เพิ่มอาหาร</button>
      
      <p className='tiltle'>จัดการข้อมูลอาหารและวัตถุดิบ</p>
      
      
      <div className='search-container'>
        <input type='text' placeholder='พิมพ์ชื่ออาหาร หรือวัตถุดิบ' value={search} onChange={handleSearchBar}>
        </input>
      </div>
      
      <div className='table-card'>
        <table>
          <thead>
            <tr>
              <th className='listname-food'>ชื่ออาหาร</th>
              <th className='listname-math'>วัตถุดิบ</th>
              <th className='listname-price'>ราคารวมต้นทุน</th>
              <th className='listname-edit'>จัดการ</th>
            </tr>
          </thead>
            <tbody>
              {loading ? (
                <tr><td className="empty-state" colSpan={4}>กำลังโหลด...</td></tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td className='empty-food'>
                    <b>ไม่พบอาหารที่ตรงเงื่อนไข</b><br/>ลองเปลี่ยนคำค้นหา
                  </td>
                </tr>
              ) : (
            rows.map((r) => (
              <tr key={r.id}>
                <td className='list-food'>{r.name}</td>
                <td className='list-ingredient'>{r.ingredientSummary}</td>
                <td className='list-price'> ฿ {r.totalCost.toFixed(2)}</td>
                <td className='list-edit'><Link to={`/foods/${r.id}`}>ดู</Link> <Link to={`/foods/${r.id}/edit`}>แก้ไข</Link></td>
              </tr>
            ))
          )}
          </tbody>
        </table>
        <div className='table-footer'>
          <span>แสดง {rows.length} รายการ</span>

        </div>
      </div>
      {/* <ul className='food-rows-container'>
        {rows.map((r) => (
          
          <li key={r.id}>
            {r.name} — ฿ {r.totalCost.toFixed(2)}
          </li>
        ))}
      </ul> */}
    </main>
  );
}
