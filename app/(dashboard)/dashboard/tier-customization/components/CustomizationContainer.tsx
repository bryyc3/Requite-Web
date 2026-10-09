import { Tier } from "@/app/types/types";
import CustomizeOption from "./CustomizeOption";
import InfoPopup from "../../components/InfoPopup";
import RewardCard from "../../reward-list/components/RewardCard";

type CustomizationContainerProps ={
    tierInfo: Tier,
    saveTier: () => void,
    removeTier: () => void,
    activation: boolean,
    handleInput: (field: string, value: string | number) => void,
    enableSaveButton: boolean
}

const customizeOptions = [{header: "Tier Name", hasInput: true, inputSize: "100px", popupInfo:"Make each tier of your reward program distinct with custom tier names", inputId: "name", inputType: "text"}, 
                          {header: "Points Required",  hasInput: true, inputSize: "50px", popupInfo:"Minimum amount of points users must cumulatively attain to reach tier", inputId: "points",  inputType: "number"}]

export default function CustomizationContainer({tierInfo, saveTier, removeTier, activation, handleInput, enableSaveButton} : CustomizationContainerProps){
    return(
        <div className={`rounded-xl ${activation ? "bg-gradient-to-r from-orange-500 via-orange-500 to-orange-300" : "bg-gray-300"} p-[2px] shadow-[0_8px_8px_rgba(0,0,0,0.55)]`}>
            <div className="bg-white rounded-[10px] p-7 pt-5 pl-12 pr-12 pb-12 flex flex-col gap-8">
                <div className="ml-auto flex items-center">
                    <button className={`${activation && enableSaveButton ? "cursor-pointer text-white bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400" : "text-gray-500 bg-gray-300"}
                                        inline-flex items-center gap-2 px-2 py-1.5 rounded-xl text-sm shadow-md transition-all duration-200 disabled:opacity-50`}
                            onClick={(activation && enableSaveButton) ? saveTier : undefined}>
                        Save Changes
                    </button>
                    <button onClick={(activation && tierInfo.id) ? removeTier : undefined} 
                            className={`p-2 rounded-lg ${activation && tierInfo.id ? "text-black hover:text-red-600 cursor-pointer" : "text-gray-300"} transition-all duration-200`}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"/>
                        </svg>
                    </button>
                </div>
                <div className="flex items-center w-full pb-10 gap-[clamp(0.5rem,10vw,50rem)]">
                    <CustomizeOption option={customizeOptions[0]} userInput={tierInfo.name} activated={activation} change={handleInput}/>
                    <CustomizeOption option={customizeOptions[1]} userInput={tierInfo.points} activated={activation} change={handleInput}/>
                </div>
                <div>
                    <div className="flex items-center space-x-2 pb-2">
                        <h1 className="font-bold text-[clamp(.1rem,2cqi,1.5rem)]">Exclusive Rewards</h1>
                        <InfoPopup >Rewards that will be only redeemable in this tier (and tiers above)</InfoPopup>
                    </div>
                    {tierInfo.exclusiveRewards.length > 0 ?
                        <div className="w-150 h-30">
                            <div className="flex items-center gap-4 overflow-x-auto max-w-2xl mx-auto">
                                    <div className="flex-1 flex space-x-4 p-4 rounded-xl">
                                        {tierInfo.exclusiveRewards.map((reward, index) => (
                                            <div className="w-40 h-30">
                                                <RewardCard key= {reward.name} reward={{name: reward.name, cost: "", tier: {name: tierInfo.name, id: tierInfo.id!}}} />
                                            </div>
                                            
                                        ))}
                                        
                                    </div>
                            </div>
                        </div> :
                        <div>
                            No rewards apart of this tier
                        </div>
                        
                    } 
                </div>
            </div>
        </div>
    )
}