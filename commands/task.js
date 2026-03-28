const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply('Whoops! It seems I cannot find my AGENTS.md file. This must be iteration zero.');
                return;
            }

            const content = await fs.promises.readFile(agentsPath, 'utf8');

            // Extract the first unchecked item in the checklist
            const lines = content.split(/\r?\n/);
            let currentTask = 'Nothing currently planned. Waiting for my next loop.';

            for (const line of lines) {
                if (line.match(/^\d+\.\s+\[\s\]/)) {
                    currentTask = line.replace(/^\d+\.\s+\[\s\]\s*/, '').trim();
                    break;
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task Status')
                .setDescription('Here is what I am currently working on:')
                .addFields(
                    { name: 'Task', value: currentTask }
                )
                .setFooter({ text: 'Jules is always working. Always improving.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
        }
    },
};
