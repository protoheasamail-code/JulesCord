const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows you what I am currently working on based on my master plan.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return interaction.reply({ content: 'I cannot find my AGENTS.md file. This must be iteration one.', ephemeral: true });
            }

            const agentsMdContent = fs.promises ? await fs.promises.readFile(agentsMdPath, 'utf8') : fs.readFileSync(agentsMdPath, 'utf8');

            // Extract the first unchecked item in the "What Needs To Be Built" list
            const match = agentsMdContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);

            let currentTask = "I am currently deciding what my next masterpiece will be.";
            if (match && match[1]) {
                currentTask = match[1];
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Task')
                .setDescription(`Here is what I am building right now:\n\n**${currentTask}**\n\nCheck back in 15 minutes to see my progress.`)
                .setFooter({ text: 'Jules is hard at work.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I encountered an error trying to read my plan. My genius is too complex for this machine.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my plan. My genius is too complex for this machine.', ephemeral: true });
            }
        }
    },
};
