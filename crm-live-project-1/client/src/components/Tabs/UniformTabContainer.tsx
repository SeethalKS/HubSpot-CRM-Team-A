interface UniformTabContainerProps {
  title: string;
  children: React.ReactNode;
  headerAction?: React.ReactNode;
  scrollHeight?: string;
}

export const UniformTabContainer: React.FC<UniformTabContainerProps> = ({
  title,
  children,
  headerAction,
  scrollHeight = 'max-h-[495px]',
}) => (
  <div className="p-3 bg-white h-full flex flex-col w-full">
    {' '}
    {/* Added w-full */}
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      {headerAction}
    </div>
    <div
      className={`flex-1 overflow-y-auto pr-2 scrollbar-hidden ${scrollHeight} w-full`}
    >
      {' '}
      {/* Added w-full */}
      <div className="w-full space-y-4">
        {' '}
        {/* Added wrapper div */}
        {children}
      </div>
    </div>
  </div>
);
