const Details = ({ news }) => {

    const { title,
        thumbnail_url,
        image_url,
        details,
        total_view,
        rating,
        author,
        others_info } = news


    return (
        <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 shadow-lg rounded-2xl overflow-hidden border">

            {/* Thumbnail */}
            <div className="relative">
                <img
                    src={thumbnail_url}
                    alt="thumbnail"
                    className="w-full h-56 object-cover"
                />
                {others_info?.is_todays_pick && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 text-xs rounded-full">
                        Today's Pick
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="p-5 space-y-4">

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                    {title}
                </h2>

                {/* Author */}
                <div className="flex items-center gap-3">
                    <img
                        src={author?.img}
                        alt="author"
                        className="w-10 h-10 rounded-full"
                    />
                    <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {author?.name}
                        </p>
                        <p className="text-xs text-gray-500">
                            {author?.published_date}
                        </p>
                    </div>
                </div>

                {/* Main Image */}
                <img
                    src={image_url}
                    alt="news"
                    className="w-full h-64 object-cover rounded-lg"
                />

                {/* Details */}
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {details.slice(0, 200)}...
                </p>

                {/* Footer */}
                <div className="flex justify-between items-center pt-3 border-t">
                    <div className="flex items-center gap-2 text-yellow-500">
                        ⭐ <span>{rating?.number}</span>
                        <span className="text-gray-500 text-xs">
                            ({rating?.badge})
                        </span>
                    </div>

                    <div className="text-gray-500 text-sm">
                        👁 {total_view}
                    </div>

                    <button className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm hover:bg-blue-600 transition">
                        Read More
                    </button>
                </div>
            </div>
        </div>
    )
}


export default Details;