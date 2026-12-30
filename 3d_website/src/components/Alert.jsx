
const Alert = ({ type, text }) => {
  return (
    <div className="absolute top-28 sm:top-10 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div
        className={`${
          type === 'danger' ? 'bg-red-800' : 'bg-blue-800'
        } w-fit max-w-[calc(100vw-2rem)] px-3 py-2 text-indigo-100 leading-snug rounded-lg flex items-center shadow-lg`}
        role="alert"
      >
        <p
          className={`${
            type === 'danger' ? 'bg-red-500' : 'bg-blue-500'
          } shrink-0 flex rounded-full uppercase px-2 py-1 font-semibold mr-3 text-xs`}
        >
          {type === 'danger' ? 'Failed' : 'Success'}
        </p>

        <p className="text-sm text-left break-words">
          {text}
        </p>
      </div>
    </div>
  );
};

export default Alert;
