// import React, { useContext } from "react";
// import { TimelineContextCreate } from "../../context/TimelineContextCreator";
// import {
//     PieChart,
//     Pie,
//     Cell,
//     Tooltip,
//     ResponsiveContainer,
// } from "recharts";

// const Stats = () => {
//     const { timeline } = useContext(TimelineContextCreate);

//     // 🔥 Count interactions
//     const counts = {
//         call: 0,
//         text: 0,
//         video: 0,
//     };

//     timeline.forEach((item) => {
//         if (counts[item.type] !== undefined) {
//             counts[item.type]++;
//         }
//     });

//     // 🔥 Data for chart
//     const data = [
//         { name: "Text", value: counts.text },
//         { name: "Call", value: counts.call },
//         { name: "Video", value: counts.video },
//     ];

//     // 🎨 Colors (match your UI vibe)
//     const COLORS = ["#7C3AED", "#1F2937", "#22C55E"];

//     // 🔥 Custom Tooltip
//     const CustomTooltip = ({ active, payload }) => {
//         if (active && payload && payload.length) {
//             return (
//                 <div className="bg-black text-white px-3 py-1 rounded text-sm">
//                     {payload[0].name}: {payload[0].value}
//                 </div>
//             );
//         }
//         return null;
//     };

//     return (
//         <div className="w-11/12 mx-auto mt-10">
//             {/* 🔥 Title */}
//             <h1 className="text-3xl font-bold mb-6">Friendship Analytics</h1>

//             {/* 🔥 Card */}
//             <div className="bg-gray-100 rounded-xl p-6 shadow-sm">
//                 <p className="text-gray-600 mb-4">By Interaction Type</p>

//                 {timeline.length === 0 ? (
//                     <p>No data available</p>
//                 ) : (
//                     <div className="flex flex-col items-center">
//                         {/* 🔥 Donut Chart */}
//                         <ResponsiveContainer width="100%" height={250}>
//                             <PieChart>
//                                 <Pie
//                                     data={data}
//                                     innerRadius={60}   // 🔥 makes donut
//                                     outerRadius={90}
//                                     paddingAngle={5}
//                                     dataKey="value"
//                                 >
//                                     {data.map((entry, index) => (
//                                         <Cell key={index} fill={COLORS[index]} />
//                                     ))}
//                                 </Pie>

//                                 <Tooltip content={<CustomTooltip />} />
//                             </PieChart>
//                         </ResponsiveContainer>

//                         {/* 🔥 Custom Legend */}
//                         <div className="flex gap-6 mt-4 text-sm">
//                             {data.map((item, index) => (
//                                 <div key={index} className="flex items-center gap-2">
//                                     <span
//                                         className="w-3 h-3 rounded-full"
//                                         style={{ backgroundColor: COLORS[index] }}
//                                     ></span>
//                                     {item.name}
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Stats;


// import React, { useContext, useMemo } from "react";
// import { TimelineContextCreate } from "../../context/TimelineContextCreator";
// import {
//     PieChart,
//     Pie,
//     Cell,
//     Tooltip,
//     ResponsiveContainer,
//     BarChart,
//     Bar,
//     XAxis,
//     YAxis,
//     CartesianGrid,
//     Legend
// } from "recharts";

// const Stats = () => {
//     const { timeline } = useContext(TimelineContextCreate);

//     // 🔥 Count interactions with useMemo for performance
//     const { counts, data, totalInteractions, friendFrequency } = useMemo(() => {
//         const counts = {
//             call: 0,
//             text: 0,
//             video: 0,
//         };

//         const friendMap = new Map();

//         timeline.forEach((item) => {
//             // Count by type
//             if (counts[item.type] !== undefined) {
//                 counts[item.type]++;
//             }

//             // Count by friend
//             if (item.name) {
//                 friendMap.set(item.name, (friendMap.get(item.name) || 0) + 1);
//             }
//         });

//         // 🔥 Data for pie chart
//         const data = [
//             { name: "Text", value: counts.text, color: "#7C3AED" },
//             { name: "Call", value: counts.call, color: "#1F2937" },
//             { name: "Video", value: counts.video, color: "#22C55E" },
//         ].filter(item => item.value > 0); // Remove zero values

//         // 🔥 Data for bar chart (top friends)
//         const friendFrequency = Array.from(friendMap.entries())
//             .map(([name, count]) => ({ name, count }))
//             .sort((a, b) => b.count - a.count)
//             .slice(0, 5); // Top 5 friends

//         const totalInteractions = timeline.length;

//         return { counts, data, totalInteractions, friendFrequency };
//     }, [timeline]);

//     // 🎨 Colors for pie chart
//     const COLORS = ["#7C3AED", "#1F2937", "#22C55E"];

//     // 🔥 Custom Tooltip
//     const CustomTooltip = ({ active, payload }) => {
//         if (active && payload && payload.length) {
//             return (
//                 <div className="bg-gray-900 text-white px-3 py-2 rounded-lg text-sm shadow-lg">
//                     <p className="font-semibold">{payload[0].name}</p>
//                     <p>Count: {payload[0].value}</p>
//                     <p>Percentage: {((payload[0].value / totalInteractions) * 100).toFixed(1)}%</p>
//                 </div>
//             );
//         }
//         return null;
//     };

//     // 🔥 Custom bar chart tooltip
//     const CustomBarTooltip = ({ active, payload, label }) => {
//         if (active && payload && payload.length) {
//             return (
//                 <div className="bg-gray-900 text-white px-3 py-2 rounded-lg text-sm shadow-lg">
//                     <p className="font-semibold">{label}</p>
//                     <p>Interactions: {payload[0].value}</p>
//                 </div>
//             );
//         }
//         return null;
//     };

//     // Calculate percentage
//     const getPercentage = (value) => {
//         if (totalInteractions === 0) return 0;
//         return ((value / totalInteractions) * 100).toFixed(1);
//     };

//     return (
//         <div className="w-11/12 mx-auto mt-10">
//             {/* 🔥 Header with stats summary */}
//             <div className="mb-8">
//                 <h1 className="text-3xl font-bold mb-2">Friendship Analytics</h1>
//                 <p className="text-gray-600">
//                     Total Interactions: <span className="font-bold text-lg">{totalInteractions}</span>
//                 </p>
//             </div>

//             {timeline.length === 0 ? (
//                 // 🔥 Empty State
//                 <div className="bg-gray-50 rounded-xl p-12 text-center">
//                     <div className="text-6xl mb-4">📊</div>
//                     <h3 className="text-xl font-semibold mb-2">No Data Available</h3>
//                     <p className="text-gray-600">
//                         Start interacting with your friends to see analytics here!
//                     </p>
//                 </div>
//             ) : (
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//                     {/* 🔥 Pie Chart Card */}
//                     <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
//                         <h2 className="text-xl font-semibold mb-2">By Interaction Type</h2>
//                         <p className="text-gray-500 text-sm mb-6">
//                             Distribution of how you connect with friends
//                         </p>

//                         <div className="flex flex-col items-center">
//                             <ResponsiveContainer width="100%" height={280}>
//                                 <PieChart>
//                                     <Pie
//                                         data={data}
//                                         innerRadius={60}
//                                         outerRadius={90}
//                                         paddingAngle={5}
//                                         dataKey="value"
//                                         label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
//                                         labelLine={false}
//                                     >
//                                         {data.map((entry, index) => (
//                                             <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
//                                         ))}
//                                     </Pie>
//                                     <Tooltip content={<CustomTooltip />} />
//                                 </PieChart>
//                             </ResponsiveContainer>

//                             {/* 🔥 Custom Legend with percentages */}
//                             <div className="flex flex-wrap gap-6 mt-4 text-sm">
//                                 {data.map((item, index) => (
//                                     <div key={index} className="flex items-center gap-2">
//                                         <span
//                                             className="w-3 h-3 rounded-full"
//                                             style={{ backgroundColor: item.color || COLORS[index] }}
//                                         ></span>
//                                         <span>{item.name}</span>
//                                         <span className="font-semibold text-gray-700">
//                                             ({item.value} - {getPercentage(item.value)}%)
//                                         </span>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>

//                     {/* 🔥 Bar Chart Card - Top Friends */}
//                     {friendFrequency.length > 0 && (
//                         <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
//                             <h2 className="text-xl font-semibold mb-2">Top Friends</h2>
//                             <p className="text-gray-500 text-sm mb-6">
//                                 Friends you interact with the most
//                             </p>

//                             <ResponsiveContainer width="100%" height={280}>
//                                 <BarChart data={friendFrequency} layout="vertical" margin={{ left: 40 }}>
//                                     <CartesianGrid strokeDasharray="3 3" />
//                                     <XAxis type="number" />
//                                     <YAxis type="category" dataKey="name" width={100} />
//                                     <Tooltip content={<CustomBarTooltip />} />
//                                     <Bar dataKey="count" fill="#7C3AED" radius={[0, 4, 4, 0]}>
//                                         {friendFrequency.map((entry, index) => (
//                                             <Cell key={`cell-${index}`} fill="#7C3AED" />
//                                         ))}
//                                     </Bar>
//                                 </BarChart>
//                             </ResponsiveContainer>
//                         </div>
//                     )}

//                     {/* 🔥 Summary Statistics Card */}
//                     <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 shadow-sm lg:col-span-2">
//                         <h2 className="text-xl font-semibold mb-4">Quick Summary</h2>
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             <div className="bg-white rounded-lg p-4 text-center">
//                                 <div className="text-3xl font-bold text-purple-600">{totalInteractions}</div>
//                                 <div className="text-gray-600 text-sm mt-1">Total Interactions</div>
//                             </div>
//                             <div className="bg-white rounded-lg p-4 text-center">
//                                 <div className="text-3xl font-bold text-green-600">{counts.text}</div>
//                                 <div className="text-gray-600 text-sm mt-1">Text Messages</div>
//                             </div>
//                             <div className="bg-white rounded-lg p-4 text-center">
//                                 <div className="text-3xl font-bold text-blue-600">{counts.call + counts.video}</div>
//                                 <div className="text-gray-600 text-sm mt-1">Calls & Video Calls</div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* 🔥 Recent Activity Preview */}
//                     <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 lg:col-span-2">
//                         <h2 className="text-xl font-semibold mb-4">Recent Interactions</h2>
//                         <div className="space-y-2">
//                             {timeline.slice(-5).reverse().map((item, index) => (
//                                 <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                                     <div className="flex items-center gap-3">
//                                         <span className="font-medium">{item.name}</span>
//                                         <span className="text-sm text-gray-500">•</span>
//                                         <span className="text-sm capitalize text-gray-600">{item.type}</span>
//                                     </div>
//                                     <span className="text-xs text-gray-400">
//                                         {item.date ? new Date(item.date).toLocaleDateString() : 'Recently'}
//                                     </span>
//                                 </div>
//                             ))}
//                             {timeline.length === 0 && (
//                                 <p className="text-gray-500 text-center py-4">No recent interactions</p>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Stats;


// import React, { useContext, useMemo } from "react";
// import { TimelineContextCreate } from "../../context/TimelineContextCreator";
// import {
//     PieChart,
//     Pie,
//     Cell,
//     Tooltip,
//     ResponsiveContainer,
// } from "recharts";

// const Stats = () => {
//     const { timeline } = useContext(TimelineContextCreate);

//     // 🔥 Count interactions with useMemo for performance
//     const { counts, data, totalInteractions } = useMemo(() => {
//         const counts = {
//             call: 0,
//             text: 0,
//             video: 0,
//         };

//         timeline.forEach((item) => {
//             if (counts[item.type] !== undefined) {
//                 counts[item.type]++;
//             }
//         });

//         // 🔥 Data for pie chart (filter out zero values)
//         const data = [
//             { name: "Text", value: counts.text, color: "#7C3AED" },
//             { name: "Call", value: counts.call, color: "#1F2937" },
//             { name: "Video", value: counts.video, color: "#22C55E" },
//         ].filter(item => item.value > 0);

//         const totalInteractions = timeline.length;

//         return { counts, data, totalInteractions };
//     }, [timeline]);

//     // 🎨 Colors for pie chart
//     const COLORS = ["#7C3AED", "#1F2937", "#22C55E"];

//     // 🔥 Custom Tooltip with percentage
//     const CustomTooltip = ({ active, payload }) => {
//         if (active && payload && payload.length) {
//             const percentage = ((payload[0].value / totalInteractions) * 100).toFixed(1);
//             return (
//                 <div className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm shadow-lg">
//                     <p className="font-semibold mb-1">{payload[0].name}</p>
//                     <p>Count: {payload[0].value}</p>
//                     <p>Percentage: {percentage}%</p>
//                 </div>
//             );
//         }
//         return null;
//     };

//     return (
//         <div className="w-11/12 mx-auto mt-10">
//             {/* 🔥 Title with total count */}
//             <div className="mb-6">
//                 <h1 className="text-3xl font-bold mb-2">Friendship Analytics</h1>
//                 <p className="text-gray-600">
//                     Total Interactions: <span className="font-bold text-purple-600 text-xl">{totalInteractions}</span>
//                 </p>
//             </div>

//             {timeline.length === 0 ? (
//                 // 🔥 Empty State
//                 <div className="bg-gray-50 rounded-xl p-12 text-center">
//                     <div className="text-6xl mb-4">📊</div>
//                     <h3 className="text-xl font-semibold mb-2">No Data Available</h3>
//                     <p className="text-gray-600">
//                         Start interacting with your friends to see analytics here!
//                     </p>
//                 </div>
//             ) : (
//                 <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
//                     <p className="text-gray-600 mb-6 text-center">By Interaction Type</p>

//                     <div className="flex flex-col items-center">
//                         {/* 🔥 Donut Chart */}
//                         <ResponsiveContainer width="100%" height={350}>
//                             <PieChart>
//                                 <Pie
//                                     data={data}
//                                     innerRadius={70}   // 🔥 makes donut
//                                     outerRadius={100}
//                                     paddingAngle={5}
//                                     dataKey="value"
//                                     label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
//                                     labelLine={{ stroke: '#ccc', strokeWidth: 1 }}
//                                 >
//                                     {data.map((entry, index) => (
//                                         <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
//                                     ))}
//                                 </Pie>
//                                 <Tooltip content={<CustomTooltip />} />
//                             </PieChart>
//                         </ResponsiveContainer>

//                         {/* 🔥 Custom Legend with percentages */}
//                         <div className="flex flex-wrap justify-center gap-8 mt-6 text-sm">
//                             {data.map((item, index) => {
//                                 const percentage = ((item.value / totalInteractions) * 100).toFixed(1);
//                                 return (
//                                     <div key={index} className="flex items-center gap-2">
//                                         <span
//                                             className="w-3 h-3 rounded-full"
//                                             style={{ backgroundColor: item.color || COLORS[index] }}
//                                         ></span>
//                                         <span className="font-medium">{item.name}</span>
//                                         <span className="text-gray-600">
//                                             ({item.value} - {percentage}%)
//                                         </span>
//                                     </div>
//                                 );
//                             })}
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Stats;

import React, { useContext } from "react";
import { TimelineContextCreate } from "../../context/TimelineContextCreator";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const Stats = () => {
    const { timeline } = useContext(TimelineContextCreate);

    const counts = {
        text: 0,
        call: 0,
        video: 0,
    };

    timeline.forEach((item) => {
        if (counts[item.type] !== undefined) {
            counts[item.type]++;
        }
    });

    const data = [
        { name: "Text", value: counts.text, color: "#7C3AED" },
        { name: "Call", value: counts.call, color: "#1F2937" },
        { name: "Video", value: counts.video, color: "#22C55E" },
    ].filter((item) => item.value > 0);

    // কাস্টম টুলটিপ
    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-gray-800 text-white px-3 py-1 rounded text-sm">
                    {payload[0].name}: {payload[0].value}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="w-11/12 mx-auto mt-10">
            <h1 className="text-2xl font-bold mb-6">Friendship Analytics</h1>

            <div className="bg-white rounded-xl p-6 shadow">
                <p className="text-center mb-4 text-gray-600">
                    By Interaction Type
                </p>

                <div style={{ width: "100%", height: 300 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={data}
                                dataKey="value"
                                innerRadius={60}
                                outerRadius={90}
                            >
                                {data.map((entry, index) => (
                                    <Cell key={index} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Simple legend like image */}
                <div className="flex justify-center gap-6 mt-4 text-sm">
                    {data.map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <span
                                className="w-3 h-3 rounded-full"
                                style={{ background: item.color }}
                            />
                            {item.name}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Stats;