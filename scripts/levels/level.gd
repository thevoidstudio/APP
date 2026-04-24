extends Node3D

var milk_collected = 0
var total_milk = 0

func _ready():
	for milk in get_tree().get_nodes_in_group("milk"):
		total_milk += 1
		if milk.has_signal("collected"):
			milk.collected.connect(_on_milk_collected)

func _on_milk_collected():
	milk_collected += 1
	update_ui()
	print("Milk collected: ", milk_collected, " / ", total_milk)

func update_ui():
	if has_node("UI/MilkCounter"):
		var label = $UI/MilkCounter
		label.text = "Milk: %d / %d" % [milk_collected, total_milk]
