import { Popover, Transition } from "@headlessui/react"
import React, { Fragment, useEffect, useState } from "react"

const SizeChart: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isClient, setIsClient] = useState(false)

  const sizes = [
    { size: "XS", bust: '32-34"' },
    { size: "S", bust: '34-36"' },
    { size: "M", bust: '36-38"' },
    { size: "L", bust: '38-40"' },
    { size: "XL", bust: '40-42"' },
    { size: "XXL", bust: '42-44"' },
    { size: "3XL", bust: '44-46"' },
    { size: "4XL", bust: '46-48"' },
    { size: "5XL", bust: '48-50"' },
  ]

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return null

  return (
    <div>
      <Popover className="relative h-full">
        <Popover.Button className="h-full">
          <button
            onClick={() => setIsOpen(true)}
            className="px-1 py-1 border border-primary-main text-primary-main rounded-md hover:bg-primary-dark"
          >
            Size Chart
          </button>
        </Popover.Button>
        <Transition
          show={isOpen}
          as={Fragment}
          enter="transition ease-out duration-200"
          enterFrom="opacity-0 translate-y-1"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-150"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-1"
        >
          <Popover.Panel
            static
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          >
            <div className="relative w-11/12 max-w-md bg-white p-4 rounded-md shadow-lg">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-4xl leading-none"
              >
                ×
              </button>

              <h2 className="text-center text-lg font-semibold mb-4 text-primary-main">
                Size Chart
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[300px] border-collapse border-2 border-primary-main">
                  <thead>
                    <tr>
                      <th className="border-2 border-primary-main px-2 py-2 text-left text-xs md:px-4 md:py-2 md:text-sm lg:text-base">
                        Size
                      </th>
                      <th className="border-2 border-primary-main px-2 py-2 text-left text-xs md:px-4 md:py-2 md:text-sm lg:text-base">
                        Bust (in inches)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sizes.map((item, index) => (
                      <tr key={index}>
                        <td className="border-2 border-primary-main px-2 py-2 text-left text-xs md:px-4 md:py-2 md:text-sm lg:text-base">
                          {item.size}
                        </td>
                        <td className="border-2 border-primary-main px-2 py-2 text-left text-xs md:px-4 md:py-2 md:text-sm lg:text-base">
                          {item.bust}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Popover.Panel>
        </Transition>
      </Popover>
    </div>
  )
}

export default SizeChart
