import React,{useState} from 'react'
import {useReactTable,getCoreRowModel,getSortedRowModel,getFilteredRowModel,getPaginationRowModel} from '@tanstack/react-table'
import {Search,ArrowUpDown,ArrowUp,ArrowDown,ChevronLeft,ChevronRight} from 'lucide-react'
const data=['自然搜索','视频号','公众号','小红书','哔哩哔哩','抖音','知乎','好友推荐','其他'].map((name,i)=>({name,users:[1560,1289,830,920,697,1062,531,329,100][i],leads:[93,152,74,57,107,143,48,28,7][i]}))
const columns=[{accessorKey:'name',header:'渠道'},{accessorKey:'users',header:'访客'},{accessorKey:'leads',header:'线索'}]
export default function Table(){
 const [filter,set]=useState('')
 const table=useReactTable({columns,data,state:{globalFilter:filter},initialState:{pagination:{pageSize:4}},getRowId:r=>r.name,getCoreRowModel:getCoreRowModel(),getSortedRowModel:getSortedRowModel(),getFilteredRowModel:getFilteredRowModel(),getPaginationRowModel:getPaginationRowModel()})
 return <div className="card data"><label className="search"><Search/><input placeholder="搜索渠道…" aria-label="搜索渠道" type="search" value={filter} onChange={e=>set(e.target.value)}/></label>
 <table><thead><tr><th><input type="checkbox" aria-label="选择本页" checked={table.getIsAllPageRowsSelected()} ref={el=>{if(el)el.indeterminate=table.getIsSomePageRowsSelected()}} onChange={table.getToggleAllPageRowsSelectedHandler()}/></th>
 {table.getFlatHeaders().map(h=>{const sort=h.column.getIsSorted(),I=sort==='asc'?ArrowUp:sort==='desc'?ArrowDown:ArrowUpDown;return <th key={h.id} aria-sort={sort?(sort==='asc'?'ascending':'descending'):'none'}><button onClick={h.column.getToggleSortingHandler()}>{h.column.columnDef.header}<I size={14}/></button></th>})}</tr></thead>
 <tbody>{table.getRowModel().rows.map(row=><tr key={row.id} className={row.getIsSelected()?'active':''}><td><input type="checkbox" aria-label={row.id} checked={row.getIsSelected()} onChange={row.getToggleSelectedHandler()}/></td>{row.getVisibleCells().map(cell=><td key={cell.id}>{cell.getValue()}</td>)}</tr>)}</tbody></table>
 {!table.getRowModel().rows.length&&<p>没有匹配的渠道</p>}
 <div className="between"><span>选中 {table.getSelectedRowModel().rows.length} 项</span><div className="line"><button aria-label="上一页" disabled={!table.getCanPreviousPage()} onClick={()=>table.previousPage()}><ChevronLeft/></button>{table.getPageCount()?table.getState().pagination.pageIndex+1:0} / {table.getPageCount()}<button aria-label="下一页" disabled={!table.getCanNextPage()} onClick={()=>table.nextPage()}><ChevronRight/></button></div></div></div>
}