import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type RoleFilterType = 'all' | 'cfo' | 'cro' | 'board' | 'pmo';

interface RoleFilterProps {
  activeRole: RoleFilterType;
  onRoleChange: (role: RoleFilterType) => void;
}

const roles: { id: RoleFilterType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'cfo', label: 'CFO' },
  { id: 'cro', label: 'CRO' },
  { id: 'board', label: 'Board' },
  { id: 'pmo', label: 'PMO' },
];

// Map milestone owners to filter roles
export const getOwnerRole = (owner: string): RoleFilterType[] => {
  const ownerLower = owner.toLowerCase();
  const mappedRoles: RoleFilterType[] = ['all'];
  
  if (ownerLower.includes('cfo') || ownerLower.includes('finance')) {
    mappedRoles.push('cfo');
  }
  if (ownerLower.includes('cro') || ownerLower.includes('risk') || ownerLower.includes('control owner')) {
    mappedRoles.push('cro');
  }
  if (ownerLower.includes('board') || ownerLower.includes('audit committee')) {
    mappedRoles.push('board');
  }
  if (ownerLower.includes('programme') || ownerLower.includes('project') || ownerLower.includes('it') || ownerLower.includes('internal audit')) {
    mappedRoles.push('pmo');
  }
  if (ownerLower.includes('ceo')) {
    mappedRoles.push('cfo', 'board');
  }
  
  return mappedRoles;
};

const RoleFilter = ({ activeRole, onRoleChange }: RoleFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {roles.map((role) => (
        <Button
          key={role.id}
          variant={activeRole === role.id ? "default" : "outline"}
          size="sm"
          onClick={() => onRoleChange(role.id)}
          className={cn(
            "transition-all",
            activeRole === role.id && "shadow-md"
          )}
        >
          {role.label}
        </Button>
      ))}
    </div>
  );
};

export default RoleFilter;
