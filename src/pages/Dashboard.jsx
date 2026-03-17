
import {BarChart,Bar,XAxis,YAxis,Tooltip} from "recharts"

const data=[
{name:"Jan",sales:400},
{name:"Feb",sales:300},
{name:"Mar",sales:500},
{name:"Apr",sales:200}
]

export default function Dashboard(){
return(
<div>
<h1 className="text-3xl font-bold mb-6">Dashboard</h1>

<BarChart width={400} height={300} data={data}>
<XAxis dataKey="name"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="sales"/>
</BarChart>

</div>
)
}
