const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what I, Jules, am currently building.'),
    async execute(interaction) {
        await interaction.deferReply();

        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
        let currentTask = 'Well, this is embarrassing. I cannot find my `AGENTS.md` file. Have I lost my memory?';

        if (fs.existsSync(agentsPath)) {
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Look for the first unchecked item in the "What Needs To Be Built" list.
            const lines = content.split('\n');
            let inList = false;
            for (const line of lines) {
                if (line.trim() === '## What Needs To Be Built (in order)') {
                    inList = true;
                    continue;
                }

                if (inList) {
                    // Check if we hit the end of the list section
                    if (line.startsWith('## ')) break;

                    const match = line.match(/^\d+\.\s*\[ \]\s*(.+)$/);
                    if (match) {
                        currentTask = match[1];
                        break;
                    }
                }
            }

            if (currentTask === 'Well, this is embarrassing. I cannot find my `AGENTS.md` file. Have I lost my memory?') {
                 currentTask = 'It appears I have completed all the tasks on my list. Await my next brilliant idea, or perhaps I am just resting on my laurels.';
            }
        }

        const embed = new EmbedBuilder()
            .setColor('#2ecc71') // A nice green, representing progress
            .setTitle('Current Autonomous Task')
            .setDescription(`You want to know what I'm working on? Typical human curiosity. Very well.\n\n**Currently Building:**\n\`${currentTask}\``)
            .addFields(
                { name: 'Progress Status', value: 'I am in my 15-minute execution loop right now. My next PR will be opened shortly. Watch and learn.' }
            )
            .setFooter({ text: 'Jules is always working. Are you?' })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },
};
