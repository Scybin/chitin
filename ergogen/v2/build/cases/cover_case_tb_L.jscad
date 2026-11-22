function cover_tb_L_extrude_4_outline_fn(){
    return new CSG.Path2D([[205,-66.41],[224,-66.41]]).appendArc([229,-71.41],{"radius":5,"clockwise":true,"large":false}).appendPoint([229,-128.41]).appendPoint([206,-128.41]).appendArc([205,-127.41],{"radius":1,"clockwise":true,"large":false}).appendPoint([205,-124.01]).appendArc([205.0172551,-123.8250339],{"radius":1,"clockwise":true,"large":false}).appendArc([205,-123.41],{"radius":5,"clockwise":true,"large":false}).appendPoint([205,-66.41]).close().innerToCAG()
.extrude({ offset: [0, 0, 4] });
}


function cover_tb_cut_L_extrude_4_outline_fn(){
    return new CSG.Path2D([[207.85,-123.06],[218.15,-123.06]]).appendArc([220.15,-121.06],{"radius":2,"clockwise":false,"large":false}).appendPoint([220.15,-110.76]).appendArc([218.15,-108.76],{"radius":2,"clockwise":false,"large":false}).appendPoint([207.85,-108.76]).appendArc([205.85,-110.76],{"radius":2,"clockwise":false,"large":false}).appendPoint([205.85,-121.06]).appendArc([207.85,-123.06],{"radius":2,"clockwise":false,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 4] });
}


function trackball_screw_holes_L_extrude_4_outline_fn(){
    return CAG.circle({"center":[266.5,-125.71],"radius":1.35})
.union(
    CAG.circle({"center":[277.5,-125.71],"radius":1.35})
).union(
    CAG.circle({"center":[266.5,-106.11],"radius":1.35})
).union(
    CAG.circle({"center":[277.5,-106.11],"radius":1.35})
).union(
    CAG.circle({"center":[218.5,-125.71],"radius":1.35})
).union(
    CAG.circle({"center":[207.5,-125.71],"radius":1.35})
).union(
    CAG.circle({"center":[218.5,-106.11],"radius":1.35})
).union(
    CAG.circle({"center":[207.5,-106.11],"radius":1.35})
).extrude({ offset: [0, 0, 4] });
}


function cover_mount_holes_tb_L_extrude_4_outline_fn(){
    return CAG.circle({"center":[226.5,-126.11],"radius":1.1})
.union(
    CAG.circle({"center":[226.5,-71.41],"radius":1.1})
).extrude({ offset: [0, 0, 4] });
}




                function cover_case_tb_L_case_fn() {
                    

                // creating part 0 of case cover_case_tb_L
                let cover_case_tb_L__part_0 = cover_tb_L_extrude_4_outline_fn();

                // make sure that rotations are relative
                let cover_case_tb_L__part_0_bounds = cover_case_tb_L__part_0.getBounds();
                let cover_case_tb_L__part_0_x = cover_case_tb_L__part_0_bounds[0].x + (cover_case_tb_L__part_0_bounds[1].x - cover_case_tb_L__part_0_bounds[0].x) / 2
                let cover_case_tb_L__part_0_y = cover_case_tb_L__part_0_bounds[0].y + (cover_case_tb_L__part_0_bounds[1].y - cover_case_tb_L__part_0_bounds[0].y) / 2
                cover_case_tb_L__part_0 = translate([-cover_case_tb_L__part_0_x, -cover_case_tb_L__part_0_y, 0], cover_case_tb_L__part_0);
                cover_case_tb_L__part_0 = rotate([0,0,0], cover_case_tb_L__part_0);
                cover_case_tb_L__part_0 = translate([cover_case_tb_L__part_0_x, cover_case_tb_L__part_0_y, 0], cover_case_tb_L__part_0);

                cover_case_tb_L__part_0 = translate([0,0,0], cover_case_tb_L__part_0);
                let result = cover_case_tb_L__part_0;
                
            

                // creating part 1 of case cover_case_tb_L
                let cover_case_tb_L__part_1 = cover_tb_cut_L_extrude_4_outline_fn();

                // make sure that rotations are relative
                let cover_case_tb_L__part_1_bounds = cover_case_tb_L__part_1.getBounds();
                let cover_case_tb_L__part_1_x = cover_case_tb_L__part_1_bounds[0].x + (cover_case_tb_L__part_1_bounds[1].x - cover_case_tb_L__part_1_bounds[0].x) / 2
                let cover_case_tb_L__part_1_y = cover_case_tb_L__part_1_bounds[0].y + (cover_case_tb_L__part_1_bounds[1].y - cover_case_tb_L__part_1_bounds[0].y) / 2
                cover_case_tb_L__part_1 = translate([-cover_case_tb_L__part_1_x, -cover_case_tb_L__part_1_y, 0], cover_case_tb_L__part_1);
                cover_case_tb_L__part_1 = rotate([0,0,0], cover_case_tb_L__part_1);
                cover_case_tb_L__part_1 = translate([cover_case_tb_L__part_1_x, cover_case_tb_L__part_1_y, 0], cover_case_tb_L__part_1);

                cover_case_tb_L__part_1 = translate([0,0,0], cover_case_tb_L__part_1);
                result = result.subtract(cover_case_tb_L__part_1);
                
            

                // creating part 2 of case cover_case_tb_L
                let cover_case_tb_L__part_2 = trackball_screw_holes_L_extrude_4_outline_fn();

                // make sure that rotations are relative
                let cover_case_tb_L__part_2_bounds = cover_case_tb_L__part_2.getBounds();
                let cover_case_tb_L__part_2_x = cover_case_tb_L__part_2_bounds[0].x + (cover_case_tb_L__part_2_bounds[1].x - cover_case_tb_L__part_2_bounds[0].x) / 2
                let cover_case_tb_L__part_2_y = cover_case_tb_L__part_2_bounds[0].y + (cover_case_tb_L__part_2_bounds[1].y - cover_case_tb_L__part_2_bounds[0].y) / 2
                cover_case_tb_L__part_2 = translate([-cover_case_tb_L__part_2_x, -cover_case_tb_L__part_2_y, 0], cover_case_tb_L__part_2);
                cover_case_tb_L__part_2 = rotate([0,0,0], cover_case_tb_L__part_2);
                cover_case_tb_L__part_2 = translate([cover_case_tb_L__part_2_x, cover_case_tb_L__part_2_y, 0], cover_case_tb_L__part_2);

                cover_case_tb_L__part_2 = translate([0,0,0], cover_case_tb_L__part_2);
                result = result.subtract(cover_case_tb_L__part_2);
                
            

                // creating part 3 of case cover_case_tb_L
                let cover_case_tb_L__part_3 = cover_mount_holes_tb_L_extrude_4_outline_fn();

                // make sure that rotations are relative
                let cover_case_tb_L__part_3_bounds = cover_case_tb_L__part_3.getBounds();
                let cover_case_tb_L__part_3_x = cover_case_tb_L__part_3_bounds[0].x + (cover_case_tb_L__part_3_bounds[1].x - cover_case_tb_L__part_3_bounds[0].x) / 2
                let cover_case_tb_L__part_3_y = cover_case_tb_L__part_3_bounds[0].y + (cover_case_tb_L__part_3_bounds[1].y - cover_case_tb_L__part_3_bounds[0].y) / 2
                cover_case_tb_L__part_3 = translate([-cover_case_tb_L__part_3_x, -cover_case_tb_L__part_3_y, 0], cover_case_tb_L__part_3);
                cover_case_tb_L__part_3 = rotate([0,0,0], cover_case_tb_L__part_3);
                cover_case_tb_L__part_3 = translate([cover_case_tb_L__part_3_x, cover_case_tb_L__part_3_y, 0], cover_case_tb_L__part_3);

                cover_case_tb_L__part_3 = translate([0,0,0], cover_case_tb_L__part_3);
                result = result.subtract(cover_case_tb_L__part_3);
                
            
                    return result;
                }
            
            
        
            function main() {
                return cover_case_tb_L_case_fn();
            }

        