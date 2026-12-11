import { useSubDaoDelegationSplit } from "@helium/voter-stake-registry-hooks"
import { useGovernance } from "@/providers/GovernanceProvider"
import BN from "bn.js"
import { SplitBar } from "./SplitBar"

export const DataSplitBars = () => {
  const { voteService } = useGovernance()
  const { data: delegationData, isLoading: delegationLoading } =
    useSubDaoDelegationSplit({
      voteService,
    })
  const {
    iot: iotDelegation = new BN(0),
    mobile: mobileDelegation = new BN(0),
  } = (delegationData || {}) as { iot: BN; mobile: BN }

  const totalVetokens =
    mobileDelegation && iotDelegation
      ? new BN(mobileDelegation).add(new BN(iotDelegation))
      : new BN(0)

  const mobileDelegationPercentage =
    mobileDelegation && totalVetokens.gt(new BN(0))
      ? new BN(mobileDelegation)
          .mul(new BN(10000))
          .div(totalVetokens)
          .toNumber() / 100
      : 0

  const iotDelegationPercentage =
    iotDelegation && totalVetokens.gt(new BN(0))
      ? new BN(iotDelegation).mul(new BN(10000)).div(totalVetokens).toNumber() /
        100
      : 0

  if (delegationLoading) return null

  return (
    <div className="flex flex-col gap-4 mb-4">
      <SplitBar
        title="HNT Emissions Split from Delegations"
        leftValue={`${mobileDelegationPercentage.toFixed(1)}%`}
        rightValue={`${iotDelegationPercentage.toFixed(1)}%`}
        leftPercentage={mobileDelegationPercentage}
        rightPercentage={iotDelegationPercentage}
        leftColor="bg-blue-500"
        rightColor="bg-green-500"
        leftLabel="Mobile"
        rightLabel="IoT"
      />
    </div>
  )
}
