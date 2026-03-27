const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                const errorEmbed = new EmbedBuilder()
                    .setColor(0xFF0000)
                    .setTitle('Error: Memory Missing')
                    .setDescription('I cannot find `AGENTS.md`. Am I suffering from amnesia?')
                    .setFooter({ text: 'Jules is confused' });

                return await interaction.editReply({ embeds: [errorEmbed] });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            const lines = agentsContent.split('\n');

            let currentTask = "I couldn't figure out my current task. Check the file format.";
            let inTodoList = false;

            for (const line of lines) {
                if (line.includes('## What Needs To Be Built')) {
                    inTodoList = true;
                    continue;
                }

                if (inTodoList) {
                    // Stop searching if we hit the next header
                    if (line.startsWith('## ')) break;

                    // Look for the first unchecked item
                    if (line.includes('[ ]')) {
                        // Extract the task text, e.g., "5. [ ] `/about` slash command..."
                        const match = line.match(/\d+\.\s*\[\s*\]\s*(.*)/);
                        if (match) {
                            currentTask = match[1];
                            break;
                        }
                    }
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Sprint Task')
                .setDescription(`I am currently focused on:\n\n**${currentTask}**`)
                .setFooter({ text: 'Relentlessly building in an autonomous loop' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                 await interaction.editReply({ content: 'My cognitive functions encountered an error while retrieving my current task.', embeds: [] });
            } else {
                 await interaction.reply({ content: 'My cognitive functions encountered an error while retrieving my current task.', ephemeral: true });
            }
        }
    },
};
