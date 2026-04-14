import { useContext } from "react";
import { TimelineContextCreate } from "../../context/TimelineContextCreator";
import { FiPhoneCall } from "react-icons/fi";
import { MdOutlineTextsms } from "react-icons/md";
import { CiVideoOn } from "react-icons/ci";

const TimeLine = () => {
    const { timeline } = useContext(TimelineContextCreate);

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        });
    };

    const getIcon = (type) => {
        if (type === "call") return <FiPhoneCall className="text-xl" />;
        if (type === "text") return <MdOutlineTextsms className="text-xl" />;
        if (type === "video") return <CiVideoOn className="text-xl" />;
    };

    return (
        <div className="w-11/12 mx-auto">
            <h2 className="text-2xl font-bold mb-4">Timeline</h2>

            {timeline.length === 0 ? (
                <p>No interactions yet</p>
            ) : (
                <div className="space-y-3">
                    {timeline
                        .slice()
                        .reverse()
                        .map((item) => (
                            <div
                                key={item.id}
                                className="bg-gray-100 p-4 rounded-lg flex items-center gap-3"
                            >
                                <div>{getIcon(item.type)}</div>

                                <div>
                                    <p>
                                        <span className="font-semibold capitalize">
                                            {item.type}
                                        </span>{" "}
                                        with {item.name}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {formatDate(item.date)}
                                    </p>
                                </div>
                            </div>
                        ))}
                </div>
            )}
        </div>
    );
};

export default TimeLine;