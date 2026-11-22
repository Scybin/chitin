function cover_L_extrude_4_outline_fn(){
    return new CSG.Path2D([[205,-66.41],[224,-66.41]]).appendArc([229,-71.41],{"radius":5,"clockwise":true,"large":false}).appendPoint([229,-110.41]).appendPoint([206,-110.41]).appendArc([205,-109.41],{"radius":1,"clockwise":true,"large":false}).appendPoint([205,-106.01]).appendArc([205.0172551,-105.8250339],{"radius":1,"clockwise":true,"large":false}).appendArc([205,-105.41],{"radius":5,"clockwise":true,"large":false}).appendPoint([205,-66.41]).close().innerToCAG()
.extrude({ offset: [0, 0, 4] });
}


function cover_mount_holes_L_extrude_4_outline_fn(){
    return CAG.circle({"center":[226.5,-107.91],"radius":1.1})
.union(
    CAG.circle({"center":[226.5,-71.41],"radius":1.1})
).extrude({ offset: [0, 0, 4] });
}




                function cover_case_L_case_fn() {
                    

                // creating part 0 of case cover_case_L
                let cover_case_L__part_0 = cover_L_extrude_4_outline_fn();

                // make sure that rotations are relative
                let cover_case_L__part_0_bounds = cover_case_L__part_0.getBounds();
                let cover_case_L__part_0_x = cover_case_L__part_0_bounds[0].x + (cover_case_L__part_0_bounds[1].x - cover_case_L__part_0_bounds[0].x) / 2
                let cover_case_L__part_0_y = cover_case_L__part_0_bounds[0].y + (cover_case_L__part_0_bounds[1].y - cover_case_L__part_0_bounds[0].y) / 2
                cover_case_L__part_0 = translate([-cover_case_L__part_0_x, -cover_case_L__part_0_y, 0], cover_case_L__part_0);
                cover_case_L__part_0 = rotate([0,0,0], cover_case_L__part_0);
                cover_case_L__part_0 = translate([cover_case_L__part_0_x, cover_case_L__part_0_y, 0], cover_case_L__part_0);

                cover_case_L__part_0 = translate([0,0,0], cover_case_L__part_0);
                let result = cover_case_L__part_0;
                
            

                // creating part 1 of case cover_case_L
                let cover_case_L__part_1 = cover_mount_holes_L_extrude_4_outline_fn();

                // make sure that rotations are relative
                let cover_case_L__part_1_bounds = cover_case_L__part_1.getBounds();
                let cover_case_L__part_1_x = cover_case_L__part_1_bounds[0].x + (cover_case_L__part_1_bounds[1].x - cover_case_L__part_1_bounds[0].x) / 2
                let cover_case_L__part_1_y = cover_case_L__part_1_bounds[0].y + (cover_case_L__part_1_bounds[1].y - cover_case_L__part_1_bounds[0].y) / 2
                cover_case_L__part_1 = translate([-cover_case_L__part_1_x, -cover_case_L__part_1_y, 0], cover_case_L__part_1);
                cover_case_L__part_1 = rotate([0,0,0], cover_case_L__part_1);
                cover_case_L__part_1 = translate([cover_case_L__part_1_x, cover_case_L__part_1_y, 0], cover_case_L__part_1);

                cover_case_L__part_1 = translate([0,0,0], cover_case_L__part_1);
                result = result.subtract(cover_case_L__part_1);
                
            
                    return result;
                }
            
            
        
            function main() {
                return cover_case_L_case_fn();
            }

        