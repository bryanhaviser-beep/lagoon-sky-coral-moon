# THE SOVEREIGN — Cinema 4D 2026 generator
# Pyramid marble plinth + walnut tiers + cassette lift then 105° tilt
# Units: millimetres. Paste into Script Manager and Execute.
# Root is rotated -90° on X so the model stands upright (Y-up C4D).

import c4d
from c4d import documents, Vector
import math

doc = documents.GetActiveDocument()
if doc is None:
    doc = documents.BaseDocument()
    documents.InsertBaseDocument(doc)

OUTER_MARBLE = 720.0
BODY = 520.0
CASSETTE = 460.0
FIELD = 440.0
VAULT = 400.0
PIVOT_X = 190.0
PIVOT_Y = 260.0


def null(name, parent=None, pos=Vector(0)):
    o = c4d.BaseObject(c4d.Onull)
    o.SetName(name)
    o.SetAbsPos(pos)
    if parent:
        o.InsertUnder(parent)
    else:
        doc.InsertObject(o)
    return o


def cube(name, size, parent=None, pos=Vector(0)):
    o = c4d.BaseObject(c4d.Ocube)
    o.SetName(name)
    o[c4d.PRIM_CUBE_LEN] = size
    o.SetAbsPos(pos)
    if parent:
        o.InsertUnder(parent)
    else:
        doc.InsertObject(o)
    return o


def mat(name, col, roughness=0.4):
    m = c4d.BaseMaterial(c4d.Mmaterial)
    m.SetName(name)
    m[c4d.MATERIAL_COLOR_COLOR] = col
    m[c4d.MATERIAL_USE_REFLECTION] = True
    doc.InsertMaterial(m)
    return m


def apply(obj, material):
    t = c4d.TextureTag()
    t.SetMaterial(material)
    obj.InsertTag(t)


M_WALNUT = mat("MAT_WALNUT", Vector(0.26, 0.15, 0.07), 0.4)
M_MAPLE = mat("MAT_MAPLE", Vector(0.82, 0.72, 0.55), 0.42)
M_MARBLE = mat("MAT_MARBLE", Vector(0.12, 0.12, 0.13), 0.22)
M_COPPER = mat("MAT_COPPER", Vector(0.72, 0.45, 0.20), 0.28)
M_SS = mat("MAT_SS", Vector(0.62, 0.64, 0.66), 0.3)
M_FELT = mat("MAT_FELT", Vector(0.1, 0.08, 0.07), 0.9)

fix = null("ROOT_FIX_ZUP")
fix.SetAbsRot(Vector(math.radians(-90), 0, 0))
root = null("THE_SOVEREIGN_MASTER", fix)

base = null("01_PYRAMID_BASE", root)
vault = null("02_COPPER_VAULT", root)
lid = null("03_CASSETTE", root)
hinge = null("04_HINGES", root)

m = cube("MARBLE_PLINTH", Vector(OUTER_MARBLE, OUTER_MARBLE, 20), base, Vector(0, 0, 10))
apply(m, M_MARBLE)
t2 = cube("WOOD_TIER_2", Vector(660, 660, 22), base, Vector(0, 0, 31))
apply(t2, M_WALNUT)
t3 = cube("WOOD_TIER_3", Vector(610, 610, 20), base, Vector(0, 0, 52))
apply(t3, M_WALNUT)
t4 = cube("WOOD_TIER_4", Vector(560, 560, 18), base, Vector(0, 0, 71))
apply(t4, M_WALNUT)
body = cube("WALNUT_BODY", Vector(BODY, BODY, 52), base, Vector(0, 0, 106))
apply(body, M_WALNUT)

ch = 26.0
apply(cube("CU_FLOOR", Vector(VAULT, VAULT, 0.8), vault, Vector(0, 0, 84)), M_COPPER)
apply(cube("CU_FRONT", Vector(VAULT, 0.8, ch), vault, Vector(0, -VAULT / 2, 84 + ch / 2)), M_COPPER)
apply(cube("CU_REAR", Vector(VAULT, 0.8, ch), vault, Vector(0, VAULT / 2, 84 + ch / 2)), M_COPPER)
apply(cube("CU_LEFT", Vector(0.8, VAULT, ch), vault, Vector(-VAULT / 2, 0, 84 + ch / 2)), M_COPPER)
apply(cube("CU_RIGHT", Vector(0.8, VAULT, ch), vault, Vector(VAULT / 2, 0, 84 + ch / 2)), M_COPPER)
apply(cube("FELT", Vector(VAULT - 12, VAULT - 12, 1.6), vault, Vector(0, 0, 88)), M_FELT)

lift = null("LID_LIFT", lid)
tilt = null("LID_TILT", lift, Vector(0, PIVOT_Y, 128))
cass = null("CASSETTE_MASTER", tilt, Vector(0, -PIVOT_Y, 0))
apply(cube("CHESS_FIELD", Vector(FIELD, FIELD, 2), cass, Vector(0, 0, 132)), M_WALNUT)
apply(cube("SUBSTRATE", Vector(FIELD, FIELD, 6), cass, Vector(0, 0, 128)), M_MAPLE)
apply(cube("ALUM", Vector(CASSETTE - 10, CASSETTE - 10, 3), cass, Vector(0, 0, 123)), M_SS)
apply(cube("CU_LID", Vector(CASSETTE - 16, CASSETTE - 16, 0.7), cass, Vector(0, 0, 121)), M_COPPER)

hL = cube("HG_JH210_L", Vector(167, 85, 54), hinge, Vector(-PIVOT_X, PIVOT_Y, 110))
hR = cube("HG_JH210_R", Vector(167, 85, 54), hinge, Vector(PIVOT_X, PIVOT_Y, 110))
apply(hL, M_SS)
apply(hR, M_SS)

doc.SetFps(60)
doc.SetMaxTime(c4d.BaseTime(180, 60))
c4d.EventAdd()
print("THE SOVEREIGN pyramid + cassette generated. Animate LID_LIFT.Z 0→4.6 then LID_TILT rotation 0→105.")
