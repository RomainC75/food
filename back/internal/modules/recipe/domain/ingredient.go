package recipe_dom

import (
	"encoding/json"
	"time"

	"github.com/google/uuid"
)

type Ingredient struct {
	id          uuid.UUID
	workspaceId uuid.UUID
	baseUnit    BaseUnit
	name        string
	createdAt   time.Time
	updatedAt   time.Time
}

func NewIngredient(id uuid.UUID, name string, baseUnit BaseUnit, workspaceId uuid.UUID, createdAt time.Time) *Ingredient {
	return &Ingredient{
		id:          id,
		name:        name,
		baseUnit:    baseUnit,
		workspaceId: workspaceId,
		createdAt:   createdAt,
		updatedAt:   createdAt,
	}
}

func (ing *Ingredient) Id() uuid.UUID {
	return ing.id
}

func (ing *Ingredient) Name() string {
	return ing.name
}

func (ing *Ingredient) BaseUnit() BaseUnit {
	return ing.baseUnit
}

func (ing *Ingredient) WorkspaceId() uuid.UUID {
	return ing.workspaceId
}

func (ing *Ingredient) SetName(new string, now time.Time) {
	ing.name = new
	ing.updatedAt = now
}

func (ing *Ingredient) SetBaseUnit(new BaseUnit, now time.Time) {
	ing.baseUnit = new
	ing.updatedAt = now
}

func (ing *Ingredient) IsSameWorkspace(workspaceId uuid.UUID) bool {
	return ing.workspaceId == workspaceId
}

func (ing *Ingredient) IsQtyValid(q Quantity) bool {
	if ing.baseUnit == Piece {
		if q.unit != Piece {
			return false
		}
	}
	if ing.baseUnit == Liter || ing.baseUnit == MilliLiter {
		if q.unit != Liter && q.unit != MilliLiter {
			return false
		}
	}
	if ing.baseUnit == Kilo || ing.baseUnit == Gram {
		if q.unit != Kilo && q.unit != Gram {
			return false
		}
	}
	return true
}

func (i *Ingredient) SetUpdatedAt(now time.Time) {
	i.updatedAt = now
}

func (i *Ingredient) Clone() *Ingredient {
	return &Ingredient{
		id:          i.id,
		name:        i.name,
		baseUnit:    i.baseUnit,
		workspaceId: i.workspaceId,
		createdAt:   i.createdAt,
		updatedAt:   i.updatedAt,
	}
}

func (i *Ingredient) MarshalJSON() ([]byte, error) {
	return json.Marshal(struct {
		ID        uuid.UUID `json:"id"`
		Name      string    `json:"name"`
		BaseUnit  BaseUnit  `json:"base_unit"`
		Workspace uuid.UUID `json:"workspace_id"`
		CreatedAt time.Time `json:"create_at"`
		UpdatedAt time.Time `json:"updated_at"`
	}{
		ID:        i.id,
		Name:      i.name,
		BaseUnit:  i.baseUnit,
		Workspace: i.workspaceId,
		CreatedAt: i.createdAt,
		UpdatedAt: i.updatedAt,
	})
}

type IngredientSnapshot struct {
	ID        uuid.UUID
	Name      string
	BaseUnit  BaseUnit
	Workspace uuid.UUID
	CreatedAt time.Time
	UpdatedAt time.Time
}

func (i *Ingredient) ToSnapshot() IngredientSnapshot {
	return IngredientSnapshot{
		ID:        i.id,
		Name:      i.name,
		BaseUnit:  i.baseUnit,
		Workspace: i.workspaceId,
		CreatedAt: i.createdAt,
		UpdatedAt: i.updatedAt,
	}
}
