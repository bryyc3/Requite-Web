export type Reward={
    id?: string;
    name: string;
    description?: string;
    tier: TierReference | null;
    cost: number | "";
}

export type BusinessInformation={
    name: string,
    location: string,
    trackingSystems:TrackingSystems,
    rewardCreated: boolean
}

export type TrackingSystems={
    point_tracker: boolean;
    visit_tracker?: boolean;
    referral_tracker?: boolean;
}

export type Tier = {
    id?: string,
    name: string,
    points: number,
    exclusiveRewards: RewardReference[]
}

export type TierCustomizationInfo ={
    activated: boolean;
    tiers: Tier[]
}

export type TierReference ={
    name: string,
    id: string,
}

export type RewardReference = {
    name: string,
    cost: number | ""
}